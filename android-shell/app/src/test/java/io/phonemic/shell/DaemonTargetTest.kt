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
        assertEquals("phonemic.local", target?.peer)
        assertNull(target?.authToken)
    }

    @Test
    fun parsesHostWithExplicitPort() {
        val target = DaemonTarget.fromPeer("192.168.1.42:19090")

        assertEquals("192.168.1.42", target?.host)
        assertEquals(19090, target?.port)
        assertEquals("192.168.1.42:19090", target?.peer)
    }

    @Test
    fun parsesDaemonTokenFromPeerQuery() {
        val target = DaemonTarget.fromPeer("192.168.1.42:19090?token=secret-token")

        assertEquals("192.168.1.42", target?.host)
        assertEquals(19090, target?.port)
        assertEquals("192.168.1.42:19090", target?.peer)
        assertEquals("secret-token", target?.authToken)
    }

    @Test
    fun rejectsPeerPathsForSafety() {
        assertNull(DaemonTarget.fromPeer("192.168.1.42:19090/extra"))
    }

    @Test
    fun rejectsBlankPeer() {
        assertNull(DaemonTarget.fromPeer("   "))
    }
}
