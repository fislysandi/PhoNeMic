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

private const val localAssetHost = "appassets.androidplatform.net"
private const val localAssetPrefix = "/assets/"

internal fun isTrustedLocalAssetUrl(scheme: String?, host: String?, path: String?): Boolean =
    scheme == "https" &&
        host == localAssetHost &&
        path?.startsWith(localAssetPrefix) == true

internal fun isTrustedLocalAssetUri(uri: Uri?): Boolean =
    uri != null && isTrustedLocalAssetUrl(uri.scheme, uri.host, uri.path)

class MainActivity : AppCompatActivity() {
    private var daemonApi: DaemonApi? = null
    private var wifiAudioStreamer: WifiAudioStreamer? = null
    private var connectedWifiPeer: String? = null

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

        @RequiresApi(24)
        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
            !isTrustedLocalAssetUri(request.url)

        @Suppress("DEPRECATION")
        override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean =
            !isTrustedLocalAssetUri(Uri.parse(url))

        @Suppress("DEPRECATION")
        override fun shouldInterceptRequest(view: WebView, url: String): WebResourceResponse? =
            assetLoader.shouldInterceptRequest(Uri.parse(url))
    }

    private inner class AndroidBridge {
        @JavascriptInterface
        fun connect(payloadJson: String): String {
            val payload = parseJsonPayload(payloadJson)
                ?: return errorJson("validation", "Invalid connect payload", "Send valid JSON transport data")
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
                ?: return errorJson(
                    "validation",
                    "Wi-Fi endpoint is required",
                    "Enter host, host:port, or host[:port]?token=<token>",
                )

            return try {
                val api = DaemonApi(target)
                val result = api.connect(transport, target.peer)
                if (result.optBoolean("ok", false)) {
                    daemonApi = api
                    connectedWifiPeer = target.peer
                }
                result.toString()
            } catch (error: Throwable) {
                errorJson("network", "Wi-Fi connect failed", error.message ?: "Check daemon host and port")
            }
        }

        @JavascriptInterface
        fun discoverPeers(payloadJson: String): String {
            val payload = parseJsonPayload(payloadJson)
                ?: return errorJson("validation", "Invalid peer discovery payload", "Send valid JSON transport data")
            val transport = payload.optString("transport", "")

            if (transport != "wifi") {
                return errorJson(
                    "bridge",
                    "Android shell currently supports Wi-Fi discovery only",
                    "Choose Wi-Fi or enter the daemon endpoint manually",
                )
            }

            return errorJson(
                "unsupported",
                "Wi-Fi peer discovery is not supported on Android",
                "Enter daemon host[:port]?token=<token> manually, then connect",
            )
        }

        @JavascriptInterface
        fun disconnect(): String {
            stopLocalStreamer()
            val api = daemonApi ?: return successJson(JSONObject().put("disconnected", true))
            return try {
                val result = api.disconnect()
                daemonApi = null
                connectedWifiPeer = null
                result.toString()
            } catch (error: Throwable) {
                daemonApi = null
                connectedWifiPeer = null
                errorJson("network", "Disconnect failed", error.message ?: "Check daemon connectivity")
            }
        }

        @JavascriptInterface
        fun startStream(): String {
            val api = daemonApi
                ?: return errorJson("state", "Connect first", "Connect to a Wi-Fi daemon before streaming")
            val peer = connectedWifiPeer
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

                val streamer = WifiAudioStreamer(api, peer)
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

        @JavascriptInterface
        fun audioPrecaution(payloadJson: String): String {
            val payload = parseJsonPayload(payloadJson) ?: return errorJson(
                "validation",
                "Invalid audio precaution payload",
                "Send valid speaker mode and loop risk values",
            )
            val speakerMode = payload.optString("speaker-mode", payload.optString("speakerMode", "unknown"))
                .trim()
                .lowercase()
            val allowLoopRisk = payload.optBoolean("allow-loop-risk", payload.optBoolean("allowLoopRisk", false))

            if (speakerMode !in setOf("headphones", "speakers", "unknown")) {
                return errorJson(
                    "validation",
                    "Invalid speaker mode",
                    "Use headphones, speakers, or unknown",
                )
            }

            val api = daemonApi
                ?: return errorJson(
                    "state",
                    "Connect first",
                    "Connect to a Wi-Fi daemon before updating audio precaution",
                )

            return try {
                api.audioPrecaution(speakerMode, allowLoopRisk).toString()
            } catch (error: Throwable) {
                errorJson("network", "Audio precaution update failed", error.message ?: "Check daemon connectivity")
            }
        }

        private fun parseJsonPayload(payloadJson: String): JSONObject? =
            runCatching { JSONObject(payloadJson) }
                .getOrElse {
                    Log.w("PhoNeMic", "Invalid bridge payload: $payloadJson", it)
                    null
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
