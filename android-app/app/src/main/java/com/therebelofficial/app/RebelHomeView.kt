package com.therebelofficial.app

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

class RebelHomeView(
    context: Context,
    private val onNavigate: (String) -> Unit,
    private val onResume: () -> Unit,
    private val onFavorites: () -> Unit,
    private val onSettings: () -> Unit,
    lastTitle: String?,
    private val theme: String
) : ScrollView(context) {
    private val palette = RebelThemePalette.from(theme)
    private val bg = palette.background
    private val white = palette.foreground
    private val muted = palette.muted
    private val red = palette.accent

    init {
        setBackgroundColor(bg)
        isFillViewport = true
        clipToPadding = false
        overScrollMode = View.OVER_SCROLL_NEVER
        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(bg)
            setPadding(0, 0, 0, dp(28))
        }
        addView(page)

        val header = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(17), dp(18), dp(14))
        }
        header.addView(TextView(context).apply {
            text = "R"
            textSize = 20f
            gravity = Gravity.CENTER
            setTextColor(white)
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            background = GradientDrawable().apply { setColor(red); cornerRadius = dp(8).toFloat() }
        }, LinearLayout.LayoutParams(dp(38), dp(38)))
        header.addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(10), 0, 0, 0)
            addView(label("THE REBEL OFFICIAL", 13, white, true))
            addView(label("ENTERTAINMENT WITHOUT LIMITS", 8, muted, true))
        }, LinearLayout.LayoutParams(0, -2, 1f))
        header.addView(label("●", 10, red, true))
        header.addView(label("  REBEL", 10, white, true))
        page.addView(header)

        val hero = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.BOTTOM
            setPadding(dp(23), dp(30), dp(23), dp(24))
            background = GradientDrawable(
                GradientDrawable.Orientation.TL_BR,
                intArrayOf(palette.heroStart, palette.heroMiddle, palette.surface, bg)
            )
            minimumHeight = dp(300)
        }
        hero.addView(label("REBEL ORIGINAL  •  FEATURED", 9, 0xffff7783.toInt(), true).apply { letterSpacing = .14f })
        hero.addView(space(12))
        hero.addView(label("YOUR NEXT\nOBSESSION.", 38, white, true).apply {
            letterSpacing = -.04f
            setLineSpacing(dp(0).toFloat(), 0.94f)
        })
        hero.addView(space(9))
        hero.addView(label("Movies  •  Series  •  Anime  •  Music  •  Gaming", 11, 0xffdedee2.toInt(), false))
        hero.addView(space(19))
        val actions = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        actions.addView(heroAction("▶  EXPLORE", true) { onNavigate("movies.html") },
            LinearLayout.LayoutParams(dp(132), dp(44)))
        actions.addView(spaceWidth(10))
        actions.addView(heroAction("⌕  SEARCH", false) { onNavigate("search.html") },
            LinearLayout.LayoutParams(dp(118), dp(44)))
        hero.addView(actions)
        page.addView(hero)

        page.addView(space(23))
        if (!lastTitle.isNullOrBlank()) {
            page.addView(sectionTitle("CONTINUE WATCHING", "Pick up where you left off"))
            val resume = LinearLayout(context).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(18), dp(14), dp(18), dp(14))
                addView(LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    addView(label(lastTitle, 14, white, true))
                    addView(label("Continue your last destination", 10, muted, false).apply { setPadding(0, dp(4), 0, 0) })
                }, LinearLayout.LayoutParams(0, -2, 1f))
                addView(label("▶", 18, red, true))
                setOnClickListener { onResume() }
            }
            page.addView(resume, sideMargins())
            page.addView(space(22))
        }

        page.addView(sectionTitle("EXPLORE REBEL", "Find your next favourite"))
        val fallbackFeatured = listOf(
            Poster("Dune: Part Two", "The desert calls. Return to Arrakis.", "trailers.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", "Dune Part Two official trailer Warner Bros", "SCI-FI", "2024"),
            Poster("Deadpool & Wolverine", "Maximum chaos. Maximum attitude.", "trailers.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg", "Deadpool and Wolverine official trailer Marvel", "ACTION", "2024"),
            Poster("Solo Leveling", "The hunter who rises above all.", "anime.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/geCRueV3ElhRTr0xtjuEWJt6dJ1.jpg", "Solo Leveling official anime trailer Aniplex", "ANIME", "2024"),
            Poster("Demon Slayer", "A breathtaking journey of swords and courage.", "trailers.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/xUfRZu2mi8jH6SzQEJGP6awsKxL.jpg", "Demon Slayer official trailer Aniplex", "ANIME", "2024")
        )
        val featuredRailHost = FrameLayout(context).apply { addView(posterRail(fallbackFeatured)) }
        page.addView(featuredRailHost)
        RebelFeaturedCatalogue.load(context, fallbackFeatured.map {
            RebelFeaturedCatalogue.Entry(it.title, it.category, it.year, it.subtitle, it.imageUrl.orEmpty(), it.url, it.trailerQuery.orEmpty())
        }) { entries ->
            val refreshed = entries.map {
                Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl, it.trailerQuery, it.category, it.year)
            }
            featuredRailHost.post {
                if (featuredRailHost.isAttachedToWindow) {
                    featuredRailHost.removeAllViews()
                    featuredRailHost.addView(posterRail(refreshed))
                }
            }
        }
        page.addView(space(22))

        val fallbackTiles = listOf(
            RebelLiveTiles.Entry("GAMING", "Games, worlds and discoveries", "gaming.html", "🎮", ""),
            RebelLiveTiles.Entry("ARCADE", "Quick games. Instant play.", "arcade.html", "▦", ""),
            RebelLiveTiles.Entry("MUSIC", "Listen, search and discover", "music.html", "♫", ""),
            RebelLiveTiles.Entry("REBEL LIVE", "Live experiences and destinations", "live.html", "◉", "")
        )
        page.addView(sectionTitle("PLAY YOUR WAY", "Live destinations — updated without an APK release"))
        val liveTilesHost = FrameLayout(context).apply {
            addView(posterRail(fallbackTiles.map { Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl.ifBlank { null }, null, "LIVE", "", it.icon) }))
        }
        page.addView(liveTilesHost)
        RebelLiveTiles.load(context, fallbackTiles) { entries ->
            val cards = entries.map { Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl.ifBlank { null }, null, "LIVE", "", it.icon) }
            liveTilesHost.post {
                if (liveTilesHost.isAttachedToWindow) {
                    liveTilesHost.removeAllViews()
                    liveTilesHost.addView(posterRail(cards))
                }
            }
        }
        page.addView(space(22))

        page.addView(sectionTitle("THE REBEL UNIVERSE", "More to discover"))
        posterRail(listOf(
            Poster("REALMS", "Gaming worlds", "realms.html", 0xff3a1d25.toInt()),
            Poster("REELS", "Short-form video", "reels.html", 0xff25344b.toInt()),
            Poster("CREATOR", "Create and connect", "community.html", 0xff343024.toInt()),
            Poster("PHOTOS", "Visual stories", "photography.html", 0xff1d3b39.toInt()),
            Poster("CONNECT", "Private chat & calls", "connect.html", 0xff3b1c2a.toInt())
        )).also { page.addView(it) }
        page.addView(space(22))

        val utilities = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(12), dp(20), dp(12))
            addView(label("MY LIST", 11, white, true), LinearLayout.LayoutParams(0, -2, 1f))
            addView(label("SETTINGS", 11, white, true).apply { setOnClickListener { onSettings() } })
        }
        utilities.setOnClickListener { onFavorites() }
        page.addView(utilities)
        page.addView(space(18))
        page.addView(label("THE REBEL OFFICIAL  •  YOUR WORLD. YOUR RULES.", 8, 0xff666a74.toInt(), true).apply {
            gravity = Gravity.CENTER
            letterSpacing = .08f
        })
    }

    private data class Poster(val title: String, val subtitle: String, val url: String, val color: Int, val imageUrl: String? = null, val trailerQuery: String? = null, val category: String = "FEATURED", val year: String = "", val icon: String = "✦")

    private fun posterRail(items: List<Poster>): View {
        val row = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEach { item ->
            val poster = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.BOTTOM
                setPadding(dp(13), dp(13), dp(11), dp(13))
                background = GradientDrawable(
                    GradientDrawable.Orientation.TL_BR,
                    intArrayOf(palette.accentDeep, palette.surface)
                ).apply { cornerRadius = dp(5).toFloat() }
                elevation = dp(7).toFloat()
                cameraDistance = dp(900).toFloat()
                val artwork = android.widget.ImageView(context).apply {
                    scaleType = android.widget.ImageView.ScaleType.CENTER_CROP
                    layoutParams = LinearLayout.LayoutParams(-1, dp(104))
                    setBackgroundColor(item.color)
                    contentDescription = item.title + " poster"
                    item.imageUrl?.let { RebelPosterLoader.load(it, this) }
                }
                addView(artwork)
                addView(label(item.icon, 19, red, true))
                addView(space(4))
                addView(label(item.title, 13, white, true))
                addView(label(item.subtitle, 9, 0xffd0d1d6.toInt(), false).apply { setPadding(0, dp(4), 0, 0) })
                setOnTouchListener { v, event ->
                    when (event.action) {
                        android.view.MotionEvent.ACTION_DOWN -> v.animate().scaleX(1.045f).scaleY(1.045f).translationZ(dp(12).toFloat()).setDuration(110).start()
                        android.view.MotionEvent.ACTION_UP, android.view.MotionEvent.ACTION_CANCEL -> v.animate().scaleX(1f).scaleY(1f).translationZ(0f).setDuration(160).start()
                    }
                    false
                }
                setOnClickListener { onNavigate(if (item.url == "trailers.html" && !item.trailerQuery.isNullOrBlank()) "trailers.html?q=" + Uri.encode(item.trailerQuery) else item.url) }
            }
            row.addView(poster, LinearLayout.LayoutParams(dp(142), dp(196)).apply { rightMargin = dp(10) })
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setPadding(dp(20), 0, dp(20), 0)
            addView(row)
        }
    }

    private fun sectionTitle(title: String, subtitle: String) = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), 0, dp(20), dp(13))
        addView(label(title, 16, white, true))
        addView(label(subtitle, 10, muted, false).apply { setPadding(0, dp(4), 0, 0) })
    }

    private fun heroAction(text: String, primary: Boolean, action: () -> Unit) = TextView(context).apply {
        this.text = text
        textSize = 10f
        gravity = Gravity.CENTER
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        setTextColor(if (primary) palette.foreground else white)
        background = GradientDrawable().apply {
            setColor(if (primary) palette.accent else palette.surface)
            cornerRadius = dp(4).toFloat()
        }
        setOnClickListener { action() }
    }

    private fun label(value: String, size: Int, color: Int, bold: Boolean) = TextView(context).apply {
        text = value
        textSize = size.toFloat()
        setTextColor(color)
        if (bold) typeface = Typeface.create("sans-serif", Typeface.BOLD)
        includeFontPadding = true
    }

    private fun space(height: Int) = View(context).apply { layoutParams = LinearLayout.LayoutParams(1, dp(height)) }
    private fun spaceWidth(width: Int) = View(context).apply { layoutParams = LinearLayout.LayoutParams(dp(width), 1) }
    private fun sideMargins() = LinearLayout.LayoutParams(-1, -2).apply {
        setMargins(dp(20), 0, dp(20), 0)
    }
    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
