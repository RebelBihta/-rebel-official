package com.therebelofficial.app

import android.content.Context
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.nio.charset.StandardCharsets
import java.util.concurrent.Executors

/** Remotely managed home tiles. Valid data is cached locally for offline fallback. */
object RebelLiveTiles {
    data class Entry(
        val title: String,
        val subtitle: String,
        val destination: String,
        val icon: String,
        val posterUrl: String
    )

    private const val FEED_URL = "https://rebelbihta.github.io/-rebel-official/content/live-tiles.json"
    private const val PREFS = "rebel_live_tiles_v1"
    private const val CACHE_KEY = "feed_json"
    private val destinations = setOf(
        "movies.html", "anime.html", "gaming.html", "arcade.html", "music.html",
        "live.html", "realms.html", "reels.html", "community.html", "photography.html",
        "connect.html", "quotes.html", "trailers.html", "series.html", "kart-racing.html"
    )
    private val executor = Executors.newSingleThreadExecutor { task ->
        Thread(task, "rebel-live-tiles").apply { isDaemon = true }
    }

    fun load(context: Context, fallback: List<Entry>, onLoaded: (List<Entry>) -> Unit) {
        val appContext = context.applicationContext
        executor.execute {
            val prefs = appContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            val downloaded = download()
            val remote = downloaded?.let(::parse)
            if (remote != null) prefs.edit().putString(CACHE_KEY, downloaded).apply()
            val cached = if (remote == null) parse(prefs.getString(CACHE_KEY, null)) else null
            val result = remote ?: cached ?: fallback
            if (remote != null || cached != null) onLoaded(result)
        }
    }

    private fun download(): String? {
        var connection: HttpURLConnection? = null
        return try {
            val url = URL(FEED_URL)
            if (url.protocol != "https") return null
            connection = url.openConnection() as? HttpURLConnection ?: return null
            connection.connectTimeout = 4500
            connection.readTimeout = 6500
            connection.instanceFollowRedirects = true
            connection.setRequestProperty("Accept", "application/json")
            connection.setRequestProperty("User-Agent", "REBELOfficial/3.7 Android")
            val status = connection.responseCode
            if (status !in 200..299) return null
            val output = ByteArrayOutputStream()
            connection.inputStream.use { input ->
                val buffer = ByteArray(4096)
                var total = 0
                while (true) {
                    val count = input.read(buffer)
                    if (count < 0) break
                    total += count
                    if (total > 96 * 1024) return null
                    output.write(buffer, 0, count)
                }
            }
            output.toString(StandardCharsets.UTF_8.name())
        } catch (_: Exception) {
            null
        } finally {
            connection?.disconnect()
        }
    }

    private fun parse(raw: String?): List<Entry>? {
        if (raw.isNullOrBlank() || raw.length > 96 * 1024) return null
        return try {
            val root = JSONObject(raw)
            if (root.optString("schema") != "rebel-live-tiles-v1") return null
            val array = root.optJSONArray("items") ?: return null
            val entries = ArrayList<Entry>()
            for (i in 0 until minOf(array.length(), 12)) {
                val item = array.optJSONObject(i) ?: continue
                val title = item.optString("title").trim()
                val subtitle = item.optString("subtitle").trim()
                val destination = item.optString("destination").trim()
                val icon = item.optString("icon", "✦").trim().take(4)
                val poster = item.optString("posterUrl").trim()
                if (title.isBlank() || title.length > 32 || subtitle.length > 70) continue
                if (destination !in destinations) continue
                if (poster.isNotBlank() && !poster.startsWith("https://", ignoreCase = true)) continue
                entries.add(Entry(title, subtitle, destination, icon.ifBlank { "✦" }, poster))
            }
            entries.takeIf { it.isNotEmpty() }
        } catch (_: Exception) {
            null
        }
    }
}
