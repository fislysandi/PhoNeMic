package io.phonemic.shell

import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.util.Log
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

private const val sampleRateHz = 48_000
private const val minChunkBytes = 1_920

class WifiAudioStreamer(private val daemonApi: DaemonApi) {
    private val executor: ExecutorService = Executors.newSingleThreadExecutor()

    @Volatile
    private var running = false

    @Volatile
    private var audioRecord: AudioRecord? = null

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
            while (running) {
                val read = record.read(buffer, 0, buffer.size)
                if (read > 0) {
                    val response = daemonApi.pushAudio(buffer.copyOf(read))
                    if (!response.optBoolean("ok", false)) {
                        Log.w("PhoNeMic", "Audio push failed: $response")
                        running = false
                    }
                }
            }
        } catch (error: Throwable) {
            Log.e("PhoNeMic", "Wi-Fi audio streamer failed", error)
        } finally {
            runCatching { record.stop() }
            runCatching { record.release() }
            audioRecord = null
            running = false
        }
    }
}
