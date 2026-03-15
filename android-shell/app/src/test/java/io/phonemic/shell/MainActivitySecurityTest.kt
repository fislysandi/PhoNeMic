package io.phonemic.shell

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class MainActivitySecurityTest {
    @Test
    fun acceptsBundledAssetUrlsOnly() {
        assertTrue(isTrustedLocalAssetUrl("https", "appassets.androidplatform.net", "/assets/index.html"))
    }

    @Test
    fun rejectsRemoteOrNonAssetUrls() {
        assertFalse(isTrustedLocalAssetUrl("https", "example.com", "/index.html"))
        assertFalse(isTrustedLocalAssetUrl("https", "appassets.androidplatform.net", "/other/index.html"))
        assertFalse(isTrustedLocalAssetUrl("file", null, "/android_asset/index.html"))
    }
}
