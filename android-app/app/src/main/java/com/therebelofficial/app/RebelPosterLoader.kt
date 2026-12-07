package com.therebelofficial.app

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.LruCache
import android.widget.ImageView
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Small shared HTTPS-only poster loader for the phone and TV dashboards.
 * Keeps network work off the UI thread, limits concurrent requests and caches
 * decoded thumbnails so repeated dashboard visits do not redownload artwork.
 */
object RebelPosterLoader {
    private val cache = object : LruCache<String, Bitmap>(
        (Runtime.getRuntime().maxMemory() / 1024L / 10L).toInt().coerceAtLeast(1024)
    ) {
        override fun sizeOf(key: String, value: Bitmap): Int = (value.byteCount / 1024).coerceAtLeast(1)
    }

    private val executor = Executors.newFixedThreadPool(3) { task ->
        Thread(task, "rebel-poster-loader").apply { isDaemon = true }
    }

    fun load(url: String, target: ImageView) {
        if (!url.startsWith("https://", ignoreCase = true)) return
        target.tag = url

        cache.get(url)?.let { bitmap ->
            target.setImageBitmap(bitmap)
            return
        }

        executor.execute {
            val bitmap = download(url)
            if (bitmap != null) cache.put(url, bitmap)
            target.post {
                if (target.tag == url && bitmap != null) {
                    target.setImageBitmap(bitmap)
                }
            }
        }
    }

    private fun download(address: String): Bitmap? {
        var connection: HttpURLConnection? = null
        return try {
            val parsed = URL(address)
            if (parsed.protocol != "https") return null
            connection = (parsed.openConnection() as? HttpURLConnection) ?: return null
            connection.connectTimeout = 6000
            connection.readTimeout = 8000
            connection.instanceFollowRedirects = true
            connection.useCaches = true
            connection.setRequestProperty("User-Agent", "REBELOfficial/3.5.3 Android")
            connection.setRequestProperty("Accept", "image/avif,image/webp,image/png,image/jpeg,*/*;q=0.5")

            val status = connection.responseCode
            if (status !in 200..299) return null
            val mime = connection.contentType?.substringBefore(';')?.trim()?.lowercase()
            if (mime != null && !mime.startsWith("image/")) return null
            if (connection.contentLengthLong > 12L * 1024L * 1024L) return null

            val options = BitmapFactory.Options().apply {
                inSampleSize = 2
                inPreferredConfig = Bitmap.Config.RGB_565
            }
            connection.inputStream.use { BitmapFactory.decodeStream(it, null, options) }
        } catch (_: Exception) {
            null
        } finally {
            connection?.disconnect()
        }
    }
}
