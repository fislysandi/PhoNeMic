package io.phonemic.shell

import android.Manifest
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Log
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import androidx.annotation.RequiresApi
import androidx.appcompat.app.AppCompatActivity
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import org.json.JSONObject

class MainActivity : AppCompatActivity() {
    private var daemonApi: DaemonApi? = null
    private var wifiAudioStreamer: WifiAudioStreamer? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val webView = findViewById<WebView>(R.id.web_view)
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.webViewClient = LocalContentWebViewClient(assetLoader)
        webView.settings.javaScriptEnabled = true
        webView.settings.allowFileAccess = false
        webView.settings.allowContentAccess = false

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
            WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)
        }

        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")
        webView.loadUrl("https://appassets.androidplatform.net/assets/index.html")
    }

    private class LocalContentWebViewClient(
        private val assetLoader: WebViewAssetLoader,
    ) : WebViewClientCompat() {

        @RequiresApi(21)
        override fun shouldInterceptRequest(
            view: WebView,
            request: WebResourceRequest,
        ): WebResourceResponse? = assetLoader.shouldInterceptRequest(request.url)

        @Suppress("DEPRECATION")
        override fun shouldInterceptRequest(view: WebView, url: String): WebResourceResponse? =
            assetLoader.shouldInterceptRequest(Uri.parse(url))
    }

    private inner class AndroidBridge {
        @JavascriptInterface
        fun connect(payloadJson: String): String {
            val payload = runCatching { JSONObject(payloadJson) }.getOrElse {
                return errorJson("validation", "Invalid connect payload", "Send valid JSON transport data")
            }
            val transport = payload.optString("transport", "")
            val peer = payload.optString("peer", "")

            if (transport != "wifi") {
                return errorJson(
                    "bridge",
                    "Android shell currently supports Wi-Fi streaming only",
                    "Choose Wi-Fi as the connection method",
                )
            }

            val target = DaemonTarget.fromPeer(peer)
                ?: return errorJson("validation", "Wi-Fi endpoint is required", "Enter host or host:port")

            return try {
                val api = DaemonApi(target)
                val result = api.connect(transport, peer)
                if (result.optBoolean("ok", false)) {
                    daemonApi = api
                }
                result.toString()
            } catch (error: Throwable) {
                errorJson("network", "Wi-Fi connect failed", error.message ?: "Check daemon host and port")
            }
        }

        @JavascriptInterface
        fun disconnect(): String {
            stopLocalStreamer()
            val api = daemonApi ?: return successJson(JSONObject().put("disconnected", true))
            return try {
                val result = api.disconnect()
                daemonApi = null
                result.toString()
            } catch (error: Throwable) {
                daemonApi = null
                errorJson("network", "Disconnect failed", error.message ?: "Check daemon connectivity")
            }
        }

        @JavascriptInterface
        fun startStream(): String {
            val api = daemonApi
                ?: return errorJson("state", "Connect first", "Connect to a Wi-Fi daemon before streaming")

            if (!hasRecordAudioPermission()) {
                requestAudioPermission()
                return errorJson(
                    "permission",
                    "Microphone permission required",
                    "Grant microphone access and tap Start stream again",
                )
            }

            return try {
                val setup = api.audioSetup()
                if (!setup.optBoolean("ok", false)) return setup.toString()

                val start = api.startStream()
                if (!start.optBoolean("ok", false)) return start.toString()

                val streamer = WifiAudioStreamer(api)
                val startError = streamer.start()
                if (startError != null) {
                    api.stopStream()
                    errorJson("audio", "Unable to start Wi-Fi microphone capture", startError)
                } else {
                    wifiAudioStreamer = streamer
                    start.toString()
                }
            } catch (error: Throwable) {
                Log.e("PhoNeMic", "Start stream failed", error)
                errorJson("network", "Start stream failed", error.message ?: "Check daemon connectivity")
            }
        }

        @JavascriptInterface
        fun stopStream(): String {
            stopLocalStreamer()
            val api = daemonApi ?: return successJson(JSONObject().put("streaming", false))
            return try {
                api.stopStream().toString()
            } catch (error: Throwable) {
                errorJson("network", "Stop stream failed", error.message ?: "Check daemon connectivity")
            }
        }

        private fun stopLocalStreamer() {
            wifiAudioStreamer?.stop()
            wifiAudioStreamer = null
        }

        private fun successJson(payload: JSONObject): String =
            payload.put("ok", true).toString()

        private fun errorJson(type: String, message: String, hint: String): String =
            JSONObject()
                .put("ok", false)
                .put(
                    "error",
                    JSONObject()
                        .put("type", type)
                        .put("message", message)
                        .put("hint", hint),
                )
                .toString()
    }

    private fun hasRecordAudioPermission(): Boolean =
        checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED

    private fun requestAudioPermission() {
        runOnUiThread {
            requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), 1001)
        }
    }
}
