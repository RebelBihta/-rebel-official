package com.therebelofficial.app

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.SystemClock
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import kotlin.math.sin

/**
 * REBEL CINEMA — native Iron HUD dashboard.
 * All existing destinations, live catalogue loading and callbacks are retained.
 */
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
    private val cyan = palette.hudAccent
    private val dpScale = resources.displayMetrics.density
    private val hudPaint = Paint(Paint.ANTI_ALIAS_FLAG)

    init {
        setBackgroundColor(bg)
        setWillNotDraw(false)
        isFillViewport = true
        clipToPadding = false
        overScrollMode = View.OVER_SCROLL_NEVER
        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.TRANSPARENT)
            setPadding(0, 0, 0, dp(34))
        }
        addView(page)

        // Compact system header.
        val header = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(18), dp(20), dp(15))
        }
        val logo = TextView(context).apply {
            text = "R"
            textSize = 21f
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(red, palette.accentDeep)).apply {
                cornerRadius = dp(12).toFloat()
                setStroke(dp(1), alpha(cyan, 145))
            }
            elevation = dp(8).toFloat()
        }
        header.addView(logo, LinearLayout.LayoutParams(dp(42), dp(42)))
        header.addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(11), 0, 0, 0)
            addView(label("THE REBEL OFFICIAL", 13, white, true).apply { letterSpacing = .08f })
            addView(label("CINEMA  /  MUSIC  /  GAMING", 8, muted, true).apply { letterSpacing = .13f; setPadding(0, dp(3), 0, 0) })
        }, LinearLayout.LayoutParams(0, -2, 1f))
        val online = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
            setPadding(dp(9), dp(7), dp(10), dp(7))
            background = hudOutline(alpha(cyan, 24), alpha(cyan, 100), 99)
            addView(View(context).apply {
                background = GradientDrawable().apply { setColor(0xff4dffb2.toInt()); shape = GradientDrawable.OVAL }
            }, LinearLayout.LayoutParams(dp(6), dp(6)))
            addView(label("  SYSTEM ONLINE", 8, cyan, true))
        }
        header.addView(online)
        page.addView(header)

        // Main cinematic hero with animated reactor rings.
        val hero = FrameLayout(context).apply {
            background = GradientDrawable(
                GradientDrawable.Orientation.TL_BR,
                intArrayOf(0xff250d18.toInt(), 0xff101c2c.toInt(), 0xff080d15.toInt())
            ).apply {
                cornerRadius = dp(22).toFloat()
                setStroke(dp(1), alpha(cyan, 95))
            }
            clipToOutline = true
            elevation = dp(10).toFloat()
            layoutParams = sideMargins(dp(1))
        }
        hero.addView(RebelHudMotionView(context, red, cyan, true), FrameLayout.LayoutParams(-1, -1))
        val heroContent = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.BOTTOM
            setPadding(dp(21), dp(23), dp(21), dp(21))
        }
        val eyebrow = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(label("◈  REBEL CINEMA / CORE INTERFACE", 8, cyan, true).apply { letterSpacing = .12f })
            addView(View(context), LinearLayout.LayoutParams(0, 1, 1f))
            addView(label("V 3.8 // HUD", 8, 0xfff3c77a.toInt(), true))
        }
        heroContent.addView(eyebrow)
        heroContent.addView(space(28))
        heroContent.addView(label("YOUR WORLD.\nYOUR RULES.", 34, white, true).apply {
            letterSpacing = -.035f
            setLineSpacing(dp(0).toFloat(), 0.94f)
        })
        heroContent.addView(space(9))
        heroContent.addView(label("Movies  •  Series  •  Anime  •  Music  •  Gaming", 10, 0xffc1d0df.toInt(), false))
        heroContent.addView(space(17))
        val actions = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        actions.addView(heroAction("▶  ENTER CINEMA", true) { onNavigate("movies.html") }, LinearLayout.LayoutParams(dp(150), dp(44)))
        actions.addView(spaceWidth(9))
        actions.addView(heroAction("⌕  SEARCH", false) { onNavigate("search.html") }, LinearLayout.LayoutParams(dp(112), dp(44)))
        heroContent.addView(actions)
        heroContent.addView(space(18))
        val telemetry = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        listOf("CORE  ONLINE", "LIVE FEED", "SECURE LINK").forEachIndexed { index, value ->
            val cell = TextView(context).apply {
                text = "●  $value"
                textSize = 7f
                letterSpacing = .06f
                gravity = Gravity.CENTER
                typeface = Typeface.DEFAULT_BOLD
                setTextColor(if (index == 1) 0xfff3c77a.toInt() else cyan)
                setPadding(dp(8), dp(8), dp(8), dp(8))
                background = hudOutline(Color.argb(30, 255, 255, 255), alpha(cyan, 55), 7)
            }
            telemetry.addView(cell, LinearLayout.LayoutParams(0, dp(30), 1f).apply { if (index > 0) leftMargin = dp(6) })
        }
        heroContent.addView(telemetry)
        hero.addView(heroContent, FrameLayout.LayoutParams(-1, -1))
        page.addView(hero, sideMargins(dp(1)))

        page.addView(space(22))
        if (!lastTitle.isNullOrBlank()) {
            page.addView(sectionTitle("RESUME YOUR SESSION", "Your last destination is ready"))
            val resume = LinearLayout(context).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(16), dp(14), dp(16), dp(14))
                background = hudOutline(palette.surface, alpha(cyan, 90), 13)
                addView(LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    addView(label(lastTitle, 13, white, true))
                    addView(label("CONTINUE WHERE YOU LEFT OFF", 8, muted, true).apply { setPadding(0, dp(5), 0, 0); letterSpacing = .08f })
                }, LinearLayout.LayoutParams(0, -2, 1f))
                addView(label("RESUME  ▶", 9, cyan, true))
                setOnClickListener { onResume() }
            }
            page.addView(resume, sideMargins())
            page.addView(space(22))
        }

        page.addView(sectionTitle("DISCOVERY MATRIX", "Featured worlds selected for you"))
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

        page.addView(space(24))
        val fallbackTiles = listOf(
            RebelLiveTiles.Entry("GAMING", "Games, worlds and discoveries", "gaming.html", "⌘", ""),
            RebelLiveTiles.Entry("ARCADE", "Quick games. Instant play.", "arcade.html", "▦", ""),
            RebelLiveTiles.Entry("MUSIC", "Listen, search and discover", "music.html", "♫", ""),
            RebelLiveTiles.Entry("REBEL LIVE", "Live experiences and destinations", "live.html", "◉", "")
        )
        page.addView(sectionTitle("LIVE MODULES", "Your REBEL destinations"))
        val liveTilesHost = FrameLayout(context).apply {
            addView(posterRail(fallbackTiles.map { Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl.ifBlank { null }, null, "MODULE", "", it.icon) }))
        }
        page.addView(liveTilesHost)
        RebelLiveTiles.load(context, fallbackTiles) { entries ->
            val cards = entries.map { Poster(it.title, it.subtitle, it.destination, palette.accentDeep, it.posterUrl.ifBlank { null }, null, "MODULE", "", it.icon) }
            liveTilesHost.post {
                if (liveTilesHost.isAttachedToWindow) {
                    liveTilesHost.removeAllViews()
                    liveTilesHost.addView(posterRail(cards))
                }
            }
        }

        page.addView(space(24))
        page.addView(sectionTitle("THE REBEL UNIVERSE", "More systems to explore"))
        page.addView(posterRail(listOf(
            Poster("REALMS", "Gaming worlds", "realms.html", 0xff3a1d25.toInt(), icon = "⌘"),
            Poster("REELS", "Short-form video", "reels.html", 0xff25344b.toInt(), icon = "▶"),
            Poster("CREATOR", "Create and connect", "community.html", 0xff343024.toInt(), icon = "✦"),
            Poster("PHOTOS", "Visual stories", "photography.html", 0xff1d3b39.toInt(), icon = "▧"),
            Poster("CONNECT", "Private chat & calls", "connect.html", 0xff3b1c2a.toInt(), icon = "◉")
        )))
        page.addView(space(24))

        val utilities = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(18), dp(15), dp(18), dp(15))
            background = hudOutline(palette.surface, alpha(cyan, 75), 13)
            addView(LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                addView(label("MY LIST / FAVOURITES", 10, white, true))
                addView(label("Your saved REBEL destinations", 8, muted, false).apply { setPadding(0, dp(4), 0, 0) })
            }, LinearLayout.LayoutParams(0, -2, 1f))
            addView(label("OPEN  ↗", 9, cyan, true))
            setOnClickListener { onFavorites() }
        }
        page.addView(utilities, sideMargins())
        page.addView(space(10))
        val settings = label("⚙  HUD SETTINGS", 9, muted, true).apply {
            gravity = Gravity.CENTER
            setPadding(dp(12), dp(12), dp(12), dp(12))
            setOnClickListener { onSettings() }
        }
        page.addView(settings)
        page.addView(space(16))
        page.addView(label("THE REBEL OFFICIAL  •  SYSTEM STATUS: OPERATIONAL", 7, alpha(muted, 190), true).apply {
            gravity = Gravity.CENTER
            letterSpacing = .1f
        })
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val step = dp(34).toFloat()
        hudPaint.style = Paint.Style.STROKE
        hudPaint.strokeWidth = dp(1).toFloat() * 0.45f
        hudPaint.color = alpha(cyan, 15)
        var x = 0f
        while (x < width) { canvas.drawLine(x, 0f, x, height.toFloat(), hudPaint); x += step }
        var y = 0f
        while (y < height) { canvas.drawLine(0f, y, width.toFloat(), y, hudPaint); y += step }
        hudPaint.color = alpha(red, 25)
        val phase = (SystemClock.uptimeMillis() % 7000L) / 7000f
        val radius = dp(70 + (12 * sin(phase * 6.28318f)).toInt()).toFloat()
        hudPaint.strokeWidth = dp(1).toFloat()
        canvas.drawCircle(width * 0.94f, height * 0.17f, radius, hudPaint)
        if (isShown) postInvalidateDelayed(48L)
    }

    private data class Poster(
        val title: String, val subtitle: String, val url: String, val color: Int,
        val imageUrl: String? = null, val trailerQuery: String? = null,
        val category: String = "FEATURED", val year: String = "", val icon: String = "✦"
    )

    private fun posterRail(items: List<Poster>): View {
        val row = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEachIndexed { index, item ->
            val card = FrameLayout(context).apply {
                background = hudOutline(palette.surface, alpha(cyan, 75), 12)
                clipToOutline = true
                elevation = dp(5).toFloat()
                cameraDistance = dp(1100).toFloat()
                val artwork = ImageView(context).apply {
                    scaleType = ImageView.ScaleType.CENTER_CROP
                    setBackgroundColor(item.color)
                    contentDescription = item.title + " poster"
                    item.imageUrl?.let { RebelPosterLoader.load(it, this) }
                }
                addView(artwork, FrameLayout.LayoutParams(-1, -1))
                val shade = View(context).apply {
                    background = GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, intArrayOf(0x00000000, 0xee05080e.toInt()))
                }
                addView(shade, FrameLayout.LayoutParams(-1, -1))
                val tag = label(item.category + if (item.year.isNotBlank()) "  /  " + item.year else "", 7, cyan, true).apply {
                    setPadding(dp(8), dp(5), dp(8), dp(5))
                    background = hudOutline(0xcc07101a.toInt(), alpha(cyan, 100), 5)
                }
                addView(tag, FrameLayout.LayoutParams(-2, -2, Gravity.TOP or Gravity.LEFT).apply { leftMargin = dp(8); topMargin = dp(8) })
                val details = LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    setPadding(dp(10), 0, dp(10), dp(10))
                    addView(label(item.title, 12, white, true).apply { maxLines = 2 })
                    addView(label(item.subtitle, 8, 0xffc2ccd7.toInt(), false).apply { maxLines = 2; setPadding(0, dp(3), 0, 0) })
                }
                addView(details, FrameLayout.LayoutParams(-1, -2, Gravity.BOTTOM))
                setOnTouchListener { v, event ->
                    when (event.action) {
                        android.view.MotionEvent.ACTION_DOWN -> v.animate().scaleX(1.035f).scaleY(1.035f).translationZ(dp(12).toFloat()).setDuration(115).start()
                        android.view.MotionEvent.ACTION_UP, android.view.MotionEvent.ACTION_CANCEL -> v.animate().scaleX(1f).scaleY(1f).translationZ(0f).setDuration(170).start()
                    }
                    false
                }
                setOnClickListener {
                    onNavigate(if (item.url == "trailers.html" && !item.trailerQuery.isNullOrBlank())
                        "trailers.html?q=" + Uri.encode(item.trailerQuery) else item.url)
                }
                alpha = 0f
                translationY = dp(8).toFloat()
                animate().alpha(1f).translationY(0f).setStartDelay(index * 35L).setDuration(280L).start()
            }
            row.addView(card, LinearLayout.LayoutParams(dp(148), dp(218)).apply { rightMargin = dp(11) })
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setPadding(dp(20), dp(2), dp(20), dp(8))
            addView(row)
        }
    }

    private fun sectionTitle(title: String, subtitle: String) = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), 0, dp(20), dp(12))
        addView(LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(View(context).apply {
                background = GradientDrawable().apply { setColor(red); cornerRadius = dp(3).toFloat() }
            }, LinearLayout.LayoutParams(dp(3), dp(17)))
            addView(label("  " + title, 13, white, true).apply { letterSpacing = .07f })
            addView(View(context), LinearLayout.LayoutParams(0, 1, 1f))
            addView(label("● LIVE", 7, cyan, true))
        })
        addView(label(subtitle, 9, muted, false).apply { setPadding(dp(5), dp(4), 0, 0) })
    }

    private fun heroAction(text: String, primary: Boolean, action: () -> Unit) = TextView(context).apply {
        this.text = text
        textSize = 9f
        gravity = Gravity.CENTER
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        letterSpacing = .04f
        setTextColor(Color.WHITE)
        background = if (primary) GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT, intArrayOf(red, palette.accentDeep)).apply {
            cornerRadius = dp(8).toFloat()
            setStroke(dp(1), alpha(cyan, 110))
        } else hudOutline(Color.argb(130, 13, 24, 36), alpha(cyan, 145), 8)
        elevation = dp(5).toFloat()
        setOnClickListener { action() }
    }

    private fun hudOutline(fill: Int, stroke: Int, radius: Int) = GradientDrawable().apply {
        setColor(fill)
        cornerRadius = dp(radius).toFloat()
        setStroke(dp(1), stroke)
    }

    private fun label(value: String, size: Int, color: Int, bold: Boolean) = TextView(context).apply {
        text = value
        textSize = size.toFloat()
        setTextColor(color)
        if (bold) typeface = Typeface.create("sans-serif", Typeface.BOLD)
        includeFontPadding = true
    }

    private fun alpha(color: Int, value: Int): Int = Color.argb(value.coerceIn(0, 255), Color.red(color), Color.green(color), Color.blue(color))
    private fun space(height: Int) = View(context).apply { layoutParams = LinearLayout.LayoutParams(1, dp(height)) }
    private fun spaceWidth(width: Int) = View(context).apply { layoutParams = LinearLayout.LayoutParams(dp(width), 1) }
    private fun sideMargins(extra: Int = 0) = LinearLayout.LayoutParams(-1, -2).apply {
        setMargins(dp(16 + extra), 0, dp(16 + extra), 0)
    }
    private fun dp(value: Int): Int = (value * dpScale + 0.5f).toInt()
}
