package io.phonemic.shell

import android.util.Base64
import org.json.JSONObject
import java.io.BufferedReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URI
import java.net.URL
import java.net.URLDecoder

private const val DEFAULT_DAEMON_PORT = 17880

private fun decodeQueryComponent(value: String): String =
    runCatching { URLDecoder.decode(value, Charsets.UTF_8.name()) }.getOrDefault(value)

private fun queryParams(rawQuery: String?): Map<String, String> =
    rawQuery
        ?.split("&")
        ?.mapNotNull { pair ->
            if (pair.isBlank()) {
                null
            } else {
                val parts = pair.split("=", limit = 2)
                val key = decodeQueryComponent(parts[0]).trim()
                val value = decodeQueryComponent(parts.getOrElse(1) { "" }).trim()
                key.takeIf { it.isNotEmpty() }?.let { it to value }
            }
        }
        ?.toMap()
        ?: emptyMap()

data class DaemonTarget(
    val host: String,
    val port: Int,
    val authToken: String? = null,
    val peer: String,
) {
    val baseUrl: String
        get() = "http://$host:$port"

    companion object {
        fun fromPeer(peer: String?): DaemonTarget? {
            val value = peer?.trim()?.takeIf { it.isNotEmpty() } ?: return null
            val candidate = if (value.contains("://")) value else "http://$value"
            val uri = runCatching { URI(candidate) }.getOrNull() ?: return null
            val host = uri.host?.takeIf { it.isNotBlank() } ?: return null
            if (!uri.userInfo.isNullOrBlank()) return null
            if (!uri.path.isNullOrBlank() && uri.path != "/") return null

            val port = if (uri.port == -1) DEFAULT_DAEMON_PORT else uri.port
            val params = queryParams(uri.rawQuery)
            val authToken = sequenceOf("token", "daemon_token", "authToken")
                .mapNotNull { key -> params[key]?.trim()?.takeIf { it.isNotEmpty() } }
                .firstOrNull()
            val normalizedPeer = if (uri.port == -1) host else "$host:$port"
            return DaemonTarget(host, port, authToken, normalizedPeer)
        }
    }
}

class DaemonApi(private val target: DaemonTarget) {
    fun connect(transport: String, peer: String = target.peer): JSONObject =
        postJson("/connect", JSONObject().put("transport", transport).put("peer", peer))

    fun discoverPeers(transport: String = "wifi"): JSONObject =
        postJson("/peers/discover", JSONObject().put("transport", transport))

    fun disconnect(): JSONObject = postJson("/disconnect", JSONObject())

    fun audioSetup(): JSONObject = postJson("/audio/setup", JSONObject())

    fun audioPrecaution(speakerMode: String, allowLoopRisk: Boolean): JSONObject =
        postJson(
            "/audio/precaution",
            JSONObject()
                .put("speaker-mode", speakerMode)
                .put("allow-loop-risk", allowLoopRisk),
        )

    fun startStream(): JSONObject = postJson("/start-stream", JSONObject())

    fun stopStream(): JSONObject = postJson("/stop-stream", JSONObject())

    fun pushAudio(bytes: ByteArray): JSONObject =
        postJson(
            "/audio/push",
            JSONObject().put("pcm16le", Base64.encodeToString(bytes, Base64.NO_WRAP)),
        )

    fun reconnectWifiStream(peer: String = target.peer): JSONObject {
        val connectResult = connect("wifi", peer)
        if (!connectResult.optBoolean("ok", false)) return connectResult

        val setupResult = audioSetup()
        if (!setupResult.optBoolean("ok", false)) return setupResult

        return startStream()
    }

    private fun postJson(path: String, body: JSONObject): JSONObject {
        val connection = (URL(target.baseUrl + path).openConnection() as HttpURLConnection).apply {
            requestMethod = "POST"
            connectTimeout = 5_000
            readTimeout = 5_000
            doOutput = true
            setRequestProperty("Content-Type", "application/json")
            target.authToken?.let { setRequestProperty("Authorization", "Bearer $it") }
        }

        return try {
            OutputStreamWriter(connection.outputStream, Charsets.UTF_8).use { writer ->
                writer.write(body.toString())
            }

            val stream = if (connection.responseCode in 200..299) {
                connection.inputStream
            } else {
                connection.errorStream
            }

            val responseText = stream?.bufferedReader()?.use(BufferedReader::readText).orEmpty()
            val response = if (responseText.isBlank()) {
                JSONObject().put("ok", connection.responseCode in 200..299)
            } else {
                JSONObject(responseText)
            }

            if (connection.responseCode in listOf(401, 403) && target.authToken.isNullOrBlank()) {
                val error = response.optJSONObject("error") ?: JSONObject().also { response.put("error", it) }
                val existingHint = error.optString("hint").trim()
                val androidHint = "On Android, enter the daemon as host[:port]?token=<token> when daemon auth is enabled"
                error.put(
                    "hint",
                    if (existingHint.isEmpty()) androidHint else "$existingHint. $androidHint",
                )
            }

            response
        } finally {
            connection.disconnect()
        }
    }
}
