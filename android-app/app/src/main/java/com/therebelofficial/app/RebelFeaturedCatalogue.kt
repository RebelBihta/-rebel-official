package com.therebelofficial.app

import android.content.Context
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.nio.charset.StandardCharsets
import java.util.concurrent.Executors

/** Remote, cacheable poster metadata shared by the mobile and TV dashboards. */
object RebelFeaturedCatalogue {
    data class Entry(
        val title: String,
        val category: String,
        val year: String,
        val subtitle: String,
        val posterUrl: String,
        val destination: String,
        val trailerQuery: String
    )

    private const val CATALOGUE_URL = "https://rebelbihta.github.io/-rebel-official/content/featured-posters.json"
    private const val PREFS = "rebel_featured_catalogue_v1"
    private const val PREF_JSON = "catalogue_json"
    private val destinations = setOf("movies.html", "anime.html", "trailers.html", "series.html")
    private val executor = Executors.newSingleThreadExecutor { task ->
        Thread(task, "rebel-featured-catalogue").apply { isDaemon = true }
    }

    fun load(context: Context, fallback: List<Entry>, onLoaded: (List<Entry>) -> Unit) {
        val appContext = context.applicationContext
        executor.execute {
            val prefs = appContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            val remoteJson = download()
            val remoteItems = remoteJson?.let(::parse)
            if (remoteItems != null) prefs.edit().putString(PREF_JSON, remoteJson).apply()

            val cachedItems = if (remoteItems == null) parse(prefs.getString(PREF_JSON, null)) else null
            val result = remoteItems ?: cachedItems ?: fallback
            if (remoteItems != null || cachedItems != null) onLoaded(result)
        }
    }

    private fun download(): String? {
        var connection: HttpURLConnection? = null
        return try {
            val url = URL(CATALOGUE_URL)
            if (url.protocol != "https") return null
            connection = url.openConnection() as? HttpURLConnection ?: return null
            connection.connectTimeout = 5000
            connection.readTimeout = 7000
            connection.instanceFollowRedirects = true
            connection.setRequestProperty("Accept", "application/json")
            connection.setRequestProperty("User-Agent", "REBELOfficial/3.6 Android")
            if (connection.contentLengthLong > 256L * 1024L) return null
            val status = connection.responseCode
            if (status !in 200..299) return null
            val output = ByteArrayOutputStream()
            connection.inputStream.use { input ->
                val buffer = ByteArray(8192)
                var total = 0
                while (true) {
                    val count = input.read(buffer)
                    if (count < 0) break
                    total += count
                    if (total > 256 * 1024) return null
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
        if (raw.isNullOrBlank() || raw.length > 256 * 1024) return null
        return try {
            val root = JSONObject(raw)
            if (root.optString("schema") != "rebel-featured-catalogue-v1") return null
            val array = root.optJSONArray("items") ?: return null
            val items = ArrayList<Entry>()
            for (index in 0 until minOf(array.length(), 16)) {
                val item = array.optJSONObject(index) ?: continue
                val title = item.optString("title").trim()
                val category = item.optString("category", "FEATURED").trim().take(24)
                val year = item.optString("year").trim().take(4)
                val subtitle = item.optString("subtitle").trim().take(100)
                val poster = item.optString("posterUrl").trim()
                val destination = item.optString("destination").trim()
                val query = item.optString("trailerQuery").trim().take(120)
                if (title.isBlank() || title.length > 70) continue
                if (!poster.startsWith("https://", ignoreCase = true)) continue
                if (destination !in destinations) continue
                items.add(Entry(title, category, year, subtitle, poster, destination, query))
            }
            items.takeIf { it.isNotEmpty() }
        } catch (_: Exception) {
            null
        }
    }
}
