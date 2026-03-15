package io.phonemic.shell

import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.util.Log
import org.json.JSONObject
import kotlin.math.min
import kotlin.random.Random
import java.io.IOException
import java.util.ArrayDeque
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

private const val sampleRateHz = 48_000
private const val minChunkBytes = 1_920
private const val chunkDurationMs = 10
private const val defaultJitterBufferMs = 60
private const val maxRetryAttempts = 3

internal fun jitterBufferChunkTarget(targetBufferMs: Int): Int =
    maxOf(1, targetBufferMs / chunkDurationMs)

internal fun retryDelayMs(attempt: Int): Long {
    val cappedAttempt = maxOf(0, attempt)
    val ceiling = min(1_200, 150 * (1 shl cappedAttempt))
    return Random.nextLong(ceiling.toLong() + 1)
}

private data class PendingChunk(
    val sequence: Long,
    val payload: ByteArray,
)

class WifiAudioStreamer(
    private val daemonApi: DaemonApi,
    private val peer: String,
) {
    private val executor: ExecutorService = Executors.newSingleThreadExecutor()
    private val jitterBuffer = ArrayDeque<PendingChunk>()

    @Volatile
    private var running = false

    @Volatile
    private var audioRecord: AudioRecord? = null

    @Volatile
    private var nextSequence = 0L

    fun start(): String? {
        if (running) return null

        val minBufferSize = AudioRecord.getMinBufferSize(
            sampleRateHz,
            AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT,
        )

        if (minBufferSize <= 0) {
            return "Unable to allocate microphone buffer"
        }

        val bufferSize = maxOf(minBufferSize, minChunkBytes * 4)
        val record = AudioRecord(
            MediaRecorder.AudioSource.MIC,
            sampleRateHz,
            AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT,
            bufferSize,
        )

        if (record.state != AudioRecord.STATE_INITIALIZED) {
            record.release()
            return "Unable to initialize microphone capture"
        }

        return try {
            record.startRecording()
            if (record.recordingState != AudioRecord.RECORDSTATE_RECORDING) {
                record.release()
                "Unable to start microphone capture"
            } else {
                audioRecord = record
                running = true
                executor.submit { streamLoop(record, ByteArray(maxOf(minChunkBytes, minBufferSize))) }
                null
            }
        } catch (error: Throwable) {
            record.release()
            error.message ?: "Unable to start microphone capture"
        }
    }

    fun stop() {
        running = false
        audioRecord?.let { record ->
            runCatching { record.stop() }
            runCatching { record.release() }
        }
        audioRecord = null
        executor.shutdownNow()
    }

    private fun streamLoop(record: AudioRecord, buffer: ByteArray) {
        try {
            val targetChunks = jitterBufferChunkTarget(defaultJitterBufferMs)
            while (running) {
                val read = record.read(buffer, 0, buffer.size)
                if (read > 0) {
                    enqueueChunk(buffer.copyOf(read))
                    while (running && jitterBuffer.size >= targetChunks) {
                        val chunk = jitterBuffer.removeFirst()
                        val response = daemonApi.pushAudio(chunk.payload)
                        if (!response.optBoolean("ok", false) && !retryChunkWithReconnect(chunk, response)) {
                            Log.w("PhoNeMic", "Audio push failed after retries: $response")
                            running = false
                        }
                    }
                }
            }
        } catch (error: Throwable) {
            Log.e("PhoNeMic", "Wi-Fi audio streamer failed", error)
        } finally {
            runCatching { record.stop() }
            runCatching { record.release() }
            jitterBuffer.clear()
            audioRecord = null
            running = false
        }
    }

    private fun enqueueChunk(payload: ByteArray) {
        jitterBuffer.addLast(PendingChunk(nextSequence++, payload))
    }

    private fun retryChunkWithReconnect(chunk: PendingChunk, failure: JSONObject): Boolean {
        if (!isRetryableFailure(failure)) {
            return false
        }

        repeat(maxRetryAttempts) { attempt ->
            runCatching { Thread.sleep(retryDelayMs(attempt)) }
            val reconnect = runCatching { daemonApi.reconnectWifiStream(peer) }.getOrNull()
            if (reconnect?.optBoolean("ok", false) == true) {
                val replay = runCatching { daemonApi.pushAudio(chunk.payload) }.getOrNull()
                if (replay?.optBoolean("ok", false) == true) {
                    return true
                }
            }
        }

        return false
    }

    private fun isRetryableFailure(response: JSONObject): Boolean {
        val error = response.optJSONObject("error") ?: return true
        return when (error.optString("type")) {
            "validation", "safety" -> false
            else -> true
        }
    }
}
