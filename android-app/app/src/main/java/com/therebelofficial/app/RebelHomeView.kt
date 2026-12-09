package com.therebelofficial.app

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

/**
 * REBEL NEXUS V4 native discovery dashboard.
 * All destinations continue to use the existing website routes and playback engine.
 */
class RebelHomeView(
    context: Context,
    private val onNavigate: (String) -> Unit,
    private val onResume: () -> Unit,
    private val onFavorites: () -> Unit,
    private val onSettings: () -> Unit,
    private val onMore: () -> Unit,
    lastTitle: String?,
    private val theme: String
) : FrameLayout(context) {
    private val palette = RebelThemePalette.from(theme)
    private val bg = palette.background
    private val foreground = palette.foreground
    private val muted = palette.muted
    private val accent = palette.accent
    private val horizontal = dp(20)

    init {
        setBackgroundColor(bg)
        clipChildren = false
        clipToPadding = false

        addView(RebelAmbientView(context, palette), LayoutParams(-1, -1))

        val scroll = ScrollView(context).apply {
            isFillViewport = true
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setBackgroundColor(Color.TRANSPARENT)
            setPadding(0, 0, 0, dp(112))
        }
        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.TRANSPARENT)
            setPadding(0, 0, 0, dp(24))
        }
        scroll.addView(page, ScrollView.LayoutParams(-1, -2))
        addView(scroll, LayoutParams(-1, -1))

        page.addView(buildHeader { scroll.smoothScrollTo(0, 0) })
        page.addView(buildHero(), LinearLayout.LayoutParams(-1, dp(360)).apply {
            setMargins(horizontal, dp(10), horizontal, dp(24))
        })

        if (!lastTitle.isNullOrBlank()) {
            page.addView(sectionHeader("PICK UP WHERE YOU LEFT", "Your last destination is ready", "RESUME"))
            page.addView(buildContinueCard(lastTitle), sideMargins(dp(12)))
            page.addView(space(24))
        }

        page.addView(sectionHeader("THE REBEL DISCOVERY", "Explore the universe. Find your next obsession.", "EXPLORE"))
        page.addView(buildQuickAccessRail())
        page.addView(space(26))

        page.addView(sectionHeader("FEATURED UNIVERSE", "Curated cinema, anime and stories", "VIEW ALL"))
        val fallbackFeatured = listOf(
            Poster("Dune: Part Two", "The desert calls. Return to Arrakis.", "trailers.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", "Dune Part Two official trailer Warner Bros", "SCI-FI", "2024"),
            Poster("Deadpool & Wolverine", "Maximum chaos. Maximum attitude.", "trailers.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg", "Deadpool and Wolverine official trailer Marvel", "ACTION", "2024"),
            Poster("Solo Leveling", "The hunter who rises above all.", "anime.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/geCRueV3ElhRTr0xtjuEWJt6dJ1.jpg", "Solo Leveling official anime trailer Aniplex", "ANIME", "2024"),
            Poster("Demon Slayer", "A breathtaking journey of swords and courage.", "trailers.html", palette.accentDeep, "https://image.tmdb.org/t/p/w500/xUfRZu2mi8jH6SzQEJGP6awsKxL.jpg", "Demon Slayer official trailer Aniplex", "ANIME", "2024")
        )
        val featuredHost = FrameLayout(context).apply { addView(posterRail(fallbackFeatured)) }
        page.addView(featuredHost)
        RebelFeaturedCatalogue.load(context, fallbackFeatured.map {
            RebelFeaturedCatalogue.Entry(it.title, it.category, it.year, it.subtitle, it.imageUrl.orEmpty(), it.url, it.trailerQuery.orEmpty())
        }) { entries ->
            val refreshed = entries.map {
                Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl, it.trailerQuery, it.category, it.year)
            }
            featuredHost.post {
                if (featuredHost.isAttachedToWindow) {
                    featuredHost.removeAllViews()
                    featuredHost.addView(posterRail(refreshed))
                }
            }
        }
        page.addView(space(26))

        val fallbackTiles = listOf(
            RebelLiveTiles.Entry("GAMING", "Games, worlds and discoveries", "gaming.html", "🎮", ""),
            RebelLiveTiles.Entry("ARCADE", "Quick games. Instant play.", "arcade.html", "▦", ""),
            RebelLiveTiles.Entry("MUSIC", "Listen, search and discover", "music.html", "♫", ""),
            RebelLiveTiles.Entry("REBEL LIVE", "Live experiences and destinations", "live.html", "◉", "")
        )
        page.addView(sectionHeader("LIVE DESTINATIONS", "Fresh places to explore across REBEL", "LIVE"))
        val liveHost = FrameLayout(context).apply {
            addView(posterRail(fallbackTiles.map {
                Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl.ifBlank { null }, null, "LIVE", "", it.icon)
            }))
        }
        page.addView(liveHost)
        RebelLiveTiles.load(context, fallbackTiles) { entries ->
            val cards = entries.map {
                Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl.ifBlank { null }, null, "LIVE", "", it.icon)
            }
            liveHost.post {
                if (liveHost.isAttachedToWindow) {
                    liveHost.removeAllViews()
                    liveHost.addView(posterRail(cards))
                }
            }
        }
        page.addView(space(26))

        page.addView(sectionHeader("INSIDE THE NEXUS", "More worlds. More ways to play.", "DISCOVER"))
        page.addView(posterRail(listOf(
            Poster("REALMS", "Gaming worlds", "realms.html", 0xff3a1d25.toInt(), icon = "⌘"),
            Poster("CREATOR", "Create and connect", "community.html", 0xff343024.toInt(), icon = "✦"),
            Poster("PHOTOS", "Visual stories", "photography.html", 0xff1d3b39.toInt(), icon = "◈"),
            Poster("CONNECT", "Private chat and calls", "connect.html", 0xff3b1c2a.toInt(), icon = "◎"),
            Poster("QUOTES", "Words and attitude", "quotes.html", 0xff263044.toInt(), icon = "❝")
        )))
        page.addView(space(28))

        val footer = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(horizontal, dp(12), horizontal, dp(18))
            addView(label("THE REBEL OFFICIAL", 10, foreground, true).apply { letterSpacing = .16f })
            addView(space(5))
            addView(label("YOUR WORLD. YOUR RULES.  •  NEXUS V4", 8, muted, true).apply { letterSpacing = .10f })
            addView(space(12))
            addView(label("MY LIST     •     THEME STUDIO     •     SETTINGS", 8, accent, true).apply {
                gravity = Gravity.CENTER
                setOnClickListener { onSettings() }
            })
        }
        page.addView(footer)

        addView(buildDock { scroll.smoothScrollTo(0, 0) }, LayoutParams(-1, dp(78), Gravity.BOTTOM).apply {
            leftMargin = dp(14)
            rightMargin = dp(14)
            bottomMargin = dp(10)
        })
    }

    private data class Poster(
        val title: String,
        val subtitle: String,
        val url: String,
        val color: Int,
        val imageUrl: String? = null,
        val trailerQuery: String? = null,
        val category: String = "FEATURED",
        val year: String = "",
        val icon: String = "✦"
    )

    private fun buildHeader(onHome: () -> Unit) = LinearLayout(context).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        setPadding(horizontal, dp(18), horizontal, dp(12))
        val mark = TextView(context).apply {
            text = "R"
            textSize = 22f
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(accent, palette.accentDeep)).apply {
                cornerRadius = dp(13).toFloat()
                setStroke(dp(1), Color.argb(150, 255, 255, 255))
            }
            elevation = dp(8).toFloat()
            setOnClickListener { onHome() }
        }
        addView(mark, LinearLayout.LayoutParams(dp(46), dp(46)))
        addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(11), 0, 0, 0)
            addView(label("THE REBEL OFFICIAL", 12, foreground, true).apply { letterSpacing = .07f })
            addView(label("N E X U S   /   ENTERTAINMENT SYSTEM", 7, muted, true).apply { setPadding(0, dp(4), 0, 0) })
        }, LinearLayout.LayoutParams(0, -2, 1f))
        addView(roundIcon("⌕", "Search REBEL") { onNavigate("search.html") })
        addView(spaceWidth(8))
        addView(roundIcon("♡", "My favourites") { onFavorites() })
        addView(spaceWidth(8))
        addView(roundIcon("⚙", "Settings") { onSettings() })
    }

    private fun buildHero(): View {
        val hero = FrameLayout(context).apply {
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(palette.heroStart, palette.heroMiddle, palette.surface, bg)).apply {
                cornerRadius = dp(24).toFloat()
                setStroke(dp(1), Color.argb(100, Color.red(accent), Color.green(accent), Color.blue(accent)))
            }
            clipToOutline = true
            elevation = dp(12).toFloat()
        }
        val artwork = ImageView(context).apply {
            scaleType = ImageView.ScaleType.CENTER_CROP
            alpha = .40f
            setBackgroundColor(palette.heroStart)
            contentDescription = "Featured REBEL cinematic artwork"
        }
        RebelPosterLoader.load("https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", artwork)
        hero.addView(artwork, LayoutParams(-1, -1))
        val shade = View(context).apply {
            background = GradientDrawable(GradientDrawable.Orientation.BOTTOM_TOP, intArrayOf(bg, Color.argb(30, 0, 0, 0), Color.TRANSPARENT))
        }
        hero.addView(shade, LayoutParams(-1, -1))
        val topLine = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(17), dp(15), dp(17), 0)
            addView(label("●  NEXUS ONLINE", 8, accent, true), LinearLayout.LayoutParams(0, -2, 1f))
            addView(pill("V4  •  LIVE", accent))
        }
        hero.addView(topLine, LayoutParams(-1, -2, Gravity.TOP))
        val copy = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), 0, dp(20), dp(22))
            addView(label("THE ENTERTAINMENT MULTIVERSE", 8, accent, true).apply { letterSpacing = .15f })
            addView(space(9))
            addView(label("ENTER THE\nREBEL UNIVERSE.", 31, foreground, true).apply {
                letterSpacing = -.035f
                setLineSpacing(0f, .95f)
            })
            addView(space(8))
            addView(label("Cinema  •  Music  •  Gaming  •  Anime  •  Creator", 10, foreground, false))
            addView(space(17))
            val actions = LinearLayout(context).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                addView(actionButton("▶  EXPLORE NOW", true) { onNavigate("explore.html") }, LinearLayout.LayoutParams(0, dp(46), 1f))
                addView(spaceWidth(9))
                addView(actionButton("♡  MY LIST", false) { onFavorites() }, LinearLayout.LayoutParams(dp(112), dp(46)))
            }
            addView(actions)
        }
        hero.addView(copy, LayoutParams(-1, -2, Gravity.BOTTOM))
        return hero
    }

    private fun buildContinueCard(title: String) = LinearLayout(context).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        setPadding(dp(16), dp(15), dp(16), dp(15))
        background = panelBackground()
        elevation = dp(4).toFloat()
        addView(TextView(context).apply {
            text = "▶"
            gravity = Gravity.CENTER
            textSize = 17f
            setTextColor(Color.WHITE)
            background = GradientDrawable().apply { setColor(accent); cornerRadius = dp(12).toFloat() }
        }, LinearLayout.LayoutParams(dp(42), dp(42)))
        addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(12), 0, 0, 0)
            addView(label(title, 13, foreground, true))
            addView(label("CONTINUE YOUR LAST DESTINATION", 8, muted, true).apply { setPadding(0, dp(4), 0, 0) })
        }, LinearLayout.LayoutParams(0, -2, 1f))
        addView(label("RESUME  ›", 9, accent, true))
        setOnClickListener { onResume() }
    }

    private fun buildQuickAccessRail(): View {
        val items = listOf(
            Poster("CINEMA", "Movies and series", "movies.html", palette.accentDeep, icon = "▣"),
            Poster("MUSIC", "Listen and discover", "music.html", palette.accentDeep, icon = "♫"),
            Poster("GAMING", "Play your world", "gaming.html", palette.accentDeep, icon = "⌘"),
            Poster("ARCADE", "Instant games", "arcade.html", palette.accentDeep, icon = "▦"),
            Poster("ANIME", "Stories beyond", "anime.html", palette.accentDeep, icon = "✦")
        )
        val row = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEach { item ->
            val card = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(14), dp(13), dp(14), dp(12))
                background = panelBackground()
                elevation = dp(5).toFloat()
                addView(label(item.icon, 24, accent, true))
                addView(space(8))
                addView(label(item.title, 10, foreground, true))
                addView(label(item.subtitle, 8, muted, false).apply { setPadding(0, dp(3), 0, 0) })
                setOnTouchListener { v, event -> animatePress(v, event) }
                setOnClickListener { onNavigate(item.url) }
            }
            row.addView(card, LinearLayout.LayoutParams(dp(138), dp(112)).apply { rightMargin = dp(10) })
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setPadding(horizontal, 0, horizontal, dp(4))
            addView(row)
        }
    }

    private fun posterRail(items: List<Poster>): View {
        val row = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEach { item ->
            val card = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                background = panelBackground()
                elevation = dp(7).toFloat()
                clipToOutline = true
                val art = FrameLayout(context).apply {
                    background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(item.color, palette.surface)).apply {
                        cornerRadius = dp(13).toFloat()
                    }
                    val image = ImageView(context).apply {
                        scaleType = ImageView.ScaleType.CENTER_CROP
                        setBackgroundColor(item.color)
                        contentDescription = item.title + " artwork"
                    }
                    item.imageUrl?.let { RebelPosterLoader.load(it, image) }
                    addView(image, LayoutParams(-1, -1))
                    addView(View(context).apply {
                        background = GradientDrawable(GradientDrawable.Orientation.BOTTOM_TOP, intArrayOf(Color.argb(210, 0, 0, 0), Color.TRANSPARENT))
                    }, LayoutParams(-1, -1))
                    addView(pill(item.category, accent), LayoutParams(-2, dp(23), Gravity.TOP or Gravity.LEFT).apply {
                        leftMargin = dp(9); topMargin = dp(9)
                    })
                    if (item.imageUrl.isNullOrBlank()) {
                        addView(label(item.icon, 35, accent, true).apply { gravity = Gravity.CENTER }, LayoutParams(-1, -1))
                    }
                }
                addView(art, LinearLayout.LayoutParams(-1, dp(166)))
                val info = LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    setPadding(dp(11), dp(10), dp(10), dp(12))
                    addView(label(item.title, 11, foreground, true).apply { maxLines = 1 })
                    addView(label(item.subtitle, 8, muted, false).apply {
                        maxLines = 2
                        setPadding(0, dp(4), 0, 0)
                    })
                }
                addView(info)
                contentDescription = item.title + ". " + item.subtitle
                setOnTouchListener { v, event -> animatePress(v, event) }
                setOnClickListener {
                    onNavigate(if (item.url == "trailers.html" && !item.trailerQuery.isNullOrBlank()) {
                        "trailers.html?q=" + Uri.encode(item.trailerQuery)
                    } else item.url)
                }
            }
            row.addView(card, LinearLayout.LayoutParams(dp(154), dp(244)).apply { rightMargin = dp(11) })
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setPadding(horizontal, dp(2), horizontal, dp(6))
            addView(row)
        }
    }

    private fun sectionHeader(title: String, subtitle: String, action: String) = LinearLayout(context).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        setPadding(horizontal, 0, horizontal, dp(13))
        val accentBar = View(context).apply {
            background = GradientDrawable().apply { setColor(accent); cornerRadius = dp(2).toFloat() }
        }
        addView(accentBar, LinearLayout.LayoutParams(dp(3), dp(34)))
        addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(10), 0, 0, 0)
            addView(label(title, 13, foreground, true).apply { letterSpacing = .06f })
            addView(label(subtitle, 8, muted, false).apply { setPadding(0, dp(4), 0, 0) })
        }, LinearLayout.LayoutParams(0, -2, 1f))
        addView(label(action + "  ›", 8, accent, true))
    }

    private fun buildDock(onHome: () -> Unit) = LinearLayout(context).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER
        setPadding(dp(7), dp(7), dp(7), dp(7))
        background = GradientDrawable().apply {
            setColor(Color.argb(232, Color.red(palette.surface), Color.green(palette.surface), Color.blue(palette.surface)))
            cornerRadius = dp(25).toFloat()
            setStroke(dp(1), Color.argb(150, Color.red(accent), Color.green(accent), Color.blue(accent)))
        }
        elevation = dp(18).toFloat()
        val items = listOf(
            Triple("⌂", "HOME", onHome),
            Triple("▣", "EXPLORE", { onNavigate("movies.html") }),
            Triple("♫", "MUSIC", { onNavigate("music.html") }),
            Triple("▦", "ARCADE", { onNavigate("arcade.html") }),
            Triple("•••", "MORE", onMore)
        )
        items.forEachIndexed { index, item ->
            val selected = index == 0
            val cell = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER
                setPadding(dp(3), dp(5), dp(3), dp(5))
                background = GradientDrawable().apply {
                    setColor(if (selected) palette.accentDeep else Color.TRANSPARENT)
                    cornerRadius = dp(17).toFloat()
                }
                addView(label(item.first, 17, if (selected) Color.WHITE else muted, true).apply { gravity = Gravity.CENTER })
                addView(label(item.second, 7, if (selected) Color.WHITE else muted, true).apply { gravity = Gravity.CENTER; letterSpacing = .04f })
                setOnTouchListener { v, event -> animatePress(v, event) }
                setOnClickListener { item.third.invoke() }
            }
            addView(cell, LinearLayout.LayoutParams(0, -1, 1f).apply {
                if (index > 0) leftMargin = dp(3)
            })
        }
    }

    private fun roundIcon(symbol: String, description: String, action: () -> Unit) = TextView(context).apply {
        text = symbol
        textSize = 20f
        gravity = Gravity.CENTER
        setTextColor(foreground)
        contentDescription = description
        background = panelBackground()
        elevation = dp(3).toFloat()
        setOnClickListener { action() }
    }.also { it.layoutParams = LinearLayout.LayoutParams(dp(40), dp(40)) }

    private fun pill(text: String, color: Int) = TextView(context).apply {
        this.text = text
        textSize = 7f
        gravity = Gravity.CENTER
        setPadding(dp(8), dp(4), dp(8), dp(4))
        setTextColor(Color.WHITE)
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        background = GradientDrawable().apply {
            setColor(Color.argb(218, Color.red(color), Color.green(color), Color.blue(color)))
            cornerRadius = dp(20).toFloat()
        }
    }

    private fun actionButton(text: String, primary: Boolean, action: () -> Unit) = TextView(context).apply {
        this.text = text
        textSize = 9f
        gravity = Gravity.CENTER
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        setTextColor(Color.WHITE)
        background = GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
            if (primary) intArrayOf(accent, palette.accentDeep) else intArrayOf(Color.argb(235, 28, 30, 38), Color.argb(225, 18, 20, 27))
        ).apply {
            cornerRadius = dp(13).toFloat()
            setStroke(dp(1), Color.argb(130, 255, 255, 255))
        }
        setOnTouchListener { v, event -> animatePress(v, event) }
        setOnClickListener { action() }
    }

    private fun panelBackground() = GradientDrawable(GradientDrawable.Orientation.TL_BR,
        intArrayOf(Color.argb(238, Color.red(palette.surface), Color.green(palette.surface), Color.blue(palette.surface)),
            Color.argb(220, Color.red(bg), Color.green(bg), Color.blue(bg)))
    ).apply {
        cornerRadius = dp(17).toFloat()
        setStroke(dp(1), Color.argb(85, Color.red(accent), Color.green(accent), Color.blue(accent)))
    }

    private fun animatePress(view: View, event: MotionEvent): Boolean {
        when (event.actionMasked) {
            MotionEvent.ACTION_DOWN -> view.animate().scaleX(.965f).scaleY(.965f).translationZ(dp(2).toFloat()).setDuration(90).start()
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> view.animate().scaleX(1f).scaleY(1f).translationZ(0f).setDuration(160).start()
        }
        return false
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
    private fun sideMargins(top: Int = 0) = LinearLayout.LayoutParams(-1, -2).apply {
        setMargins(horizontal, dp(top), horizontal, 0)
    }
    private fun dp(value: Int): Int = (value * resources.displayMetrics.density + .5f).toInt()
}
