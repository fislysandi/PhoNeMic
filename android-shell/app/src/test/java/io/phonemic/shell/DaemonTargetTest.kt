package io.phonemic.shell

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class DaemonTargetTest {
    @Test
    fun parsesHostWithoutPortUsingDefaultDaemonPort() {
        val target = DaemonTarget.fromPeer("phonemic.local")

        assertEquals("phonemic.local", target?.host)
        assertEquals(17880, target?.port)
    }

    @Test
    fun parsesHostWithExplicitPort() {
        val target = DaemonTarget.fromPeer("192.168.1.42:19090")

        assertEquals("192.168.1.42", target?.host)
        assertEquals(19090, target?.port)
    }

    @Test
    fun rejectsBlankPeer() {
        assertNull(DaemonTarget.fromPeer("   "))
    }
}
