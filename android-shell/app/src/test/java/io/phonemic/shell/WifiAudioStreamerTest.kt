package io.phonemic.shell

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class WifiAudioStreamerTest {
    @Test
    fun jitterBufferChunkTargetRoundsDownToChunkCount() {
        assertEquals(6, jitterBufferChunkTarget(60))
        assertEquals(1, jitterBufferChunkTarget(5))
    }

    @Test
    fun retryDelayStaysWithinExpectedBackoffWindow() {
        repeat(10) {
            val delay = retryDelayMs(2)
            assertTrue(delay in 0..600)
        }
    }
}
