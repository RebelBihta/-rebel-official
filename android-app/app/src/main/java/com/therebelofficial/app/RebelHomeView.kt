package com.therebelofficial.app

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.SystemClock
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import kotlin.math.min

/**
 * Native REBEL CINEMA dashboard — Iron HUD visual language.
 * Keeps all catalogue feeds and existing navigation callbacks intact.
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
) : ScrollView(context) {
    private val palette = RebelThemePalette.from(theme)
    private val bg = Color.rgb(5, 9, 15)
    private val white = Color.rgb(238, 247, 252)
    private val muted = Color.rgb(132, 157, 174)
    private val cyan = Color.rgb(67, 224, 255)
    private val red = palette.accent

    init {
        setBackgroundColor(bg)
        isFillViewport = true
        clipToPadding = false
        overScrollMode = View.OVER_SCROLL_NEVER
        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(bg)
            setPadding(0, 0, 0, dp(34))
        }
        addView(page)

        val header = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(19), dp(18), dp(19), dp(13))
        }
        val emblem = TextView(context).apply {
            text = "R"
            textSize = 20f
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                intArrayOf(red, Color.rgb(72, 12, 25))).apply {
                cornerRadius = dp(11).toFloat()
                setStroke(dp(1), 0xfffb6574.toInt())
            }
        }
        header.addView(emblem, LinearLayout.LayoutParams(dp(42), dp(42)))
        header.addView(LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(11), 0, 0, 0)
            addView(label("REBEL CINEMA", 14, white, true).apply { letterSpacing = .10f })
            addView(label("PERSONAL ENTERTAINMENT SYSTEM", 7, muted, true).apply {
                setPadding(0, dp(3), 0, 0); letterSpacing = .12f
            })
        }, LinearLayout.LayoutParams(0, -2, 1f))
        val live = TextView(context).apply {
            text = "● ONLINE"
            textSize = 8f
            letterSpacing = .10f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(cyan)
            setPadding(dp(9), dp(7), dp(9), dp(7))
            background = hudPanel(0x182cecff)
        }
        live.setOnClickListener { onNavigate("live.html") }
        header.addView(live)
        val search = TextView(context).apply {
            text = "⌕"
            textSize = 24f
            gravity = Gravity.CENTER
            setTextColor(white)
            background = hudPanel(0x182cecff)
            contentDescription = "Search REBEL"
            setOnClickListener { onNavigate("search.html") }
        }
        header.addView(search, LinearLayout.LayoutParams(dp(40), dp(40)).apply { leftMargin = dp(9) })
        page.addView(header)

        val telemetry = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(5), dp(20), dp(12))
            addView(label("SYSTEM STATUS", 8, muted, true), LinearLayout.LayoutParams(0, -2, 1f))
            addView(label("HUD / CORE  •  V3", 8, cyan, true))
        }
        page.addView(telemetry)

        val heroFrame = FrameLayout(context).apply {
            layoutParams = sideMargins()
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                intArrayOf(0xff102b3b.toInt(), 0xff091722.toInt(), 0xff090d15.toInt())).apply {
                cornerRadius = dp(19).toFloat()
                setStroke(dp(1), 0x8843dfff.toInt())
            }
            clipToOutline = true
            elevation = dp(8).toFloat()
            minimumHeight = dp(345)
        }
        heroFrame.addView(HudScanner(context, cyan, red), FrameLayout.LayoutParams(-1, -1))
        val hero = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.BOTTOM
            setPadding(dp(21), dp(23), dp(21), dp(20))
        }
        val topLine = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(label("◈  REBEL ORIGINALS", 8, cyan, true), LinearLayout.LayoutParams(0, -2, 1f))
            addView(label("01 / 07", 8, muted, true))
        }
        hero.addView(topLine)
        hero.addView(space(36))
        hero.addView(label("YOUR WORLD.\nYOUR RULES.", 35, white, true).apply {
            letterSpacing = -.035f
            setLineSpacing(dp(1).toFloat(), .94f)
            setShadowLayer(dp(16).toFloat(), 0f, 0f, 0x8843dfff.toInt())
        })
        hero.addView(space(10))
        hero.addView(label("MOVIES  /  SERIES  /  MUSIC  /  GAMING", 9, 0xffb7d5e2.toInt(), true).apply {
            letterSpacing = .07f
        })
        hero.addView(space(19))
        val actions = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        actions.addView(heroAction("▶  ENTER CINEMA", true) { onNavigate("movies.html") },
            LinearLayout.LayoutParams(0, dp(46), 1.25f))
        actions.addView(spaceWidth(9))
        actions.addView(heroAction("⌕  SEARCH", false) { onNavigate("search.html") },
            LinearLayout.LayoutParams(0, dp(46), .85f))
        hero.addView(actions)
        heroFrame.addView(hero, FrameLayout.LayoutParams(-1, -1))
        page.addView(heroFrame)
        page.addView(space(18))

        // Eight direct-entry destinations inspired by the REBEL Universe concept.
        page.addView(sectionTitle("ENTER THE UNIVERSE", "Your favourite worlds, one tap away"))
        val quickLinks = listOf(
            Triple("▣", "MOVIES", "movies.html"),
            Triple("♫", "SONGS", "music.html"),
            Triple("▶", "CINEMA", "trailers.html"),
            Triple("◉", "LIVE TV", "live.html"),
            Triple("🎮", "GAMING", "gaming.html"),
            Triple("▦", "ARCADE", "arcade.html"),
            Triple("◇", "REALMS", "realms.html"),
            Triple("•••", "MORE", "")
        )
        quickLinks.chunked(4).forEachIndexed { rowIndex, rowItems ->
            val quickRow = LinearLayout(context).apply {
                orientation = LinearLayout.HORIZONTAL
                setPadding(dp(20), 0, dp(20), 0)
            }
            rowItems.forEachIndexed { index, item ->
                val tile = quickTile(item.first, item.second) {
                    if (item.third.isBlank()) onMore() else onNavigate(item.third)
                }
                quickRow.addView(tile, LinearLayout.LayoutParams(0, dp(82), 1f).apply {
                    if (index > 0) leftMargin = dp(8)
                })
            }
            page.addView(quickRow)
            if (rowIndex == 0) page.addView(space(8))
        }
        page.addView(space(20))

        val metrics = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            setPadding(dp(20), 0, dp(20), 0)
        }
        listOf(Triple("01", "CINEMA", "movies.html"), Triple("02", "SOUND", "music.html"), Triple("03", "ARCADE", "arcade.html")).forEachIndexed { i, item ->
            val cell = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(12), dp(12), dp(8), dp(12))
                background = hudPanel(0x1025d5f2)
                addView(label(item.first, 16, cyan, true))
                addView(label(item.second, 8, white, true).apply {
                    setPadding(0, dp(3), 0, 0); letterSpacing = .10f
                })
                setOnClickListener { onNavigate(item.third) }
            }
            metrics.addView(cell, LinearLayout.LayoutParams(0, dp(65), 1f).apply {
                if (i > 0) leftMargin = dp(8)
            })
        }
        page.addView(metrics)
        page.addView(space(25))

        if (!lastTitle.isNullOrBlank()) {
            page.addView(sectionTitle("RESUME SESSION", "Continue from your last destination"))
            val resume = LinearLayout(context).apply {
                orientation = LinearLayout.HORIZONTAL
                gravity = Gravity.CENTER_VERTICAL
                setPadding(dp(16), dp(15), dp(16), dp(15))
                background = hudPanel(0x1827d9ef)
                addView(LinearLayout(context).apply {
                    orientation = LinearLayout.VERTICAL
                    addView(label(lastTitle, 13, white, true))
                    addView(label("SESSION SAVED  •  TAP TO RESUME", 8, muted, true).apply { setPadding(0, dp(5), 0, 0) })
                }, LinearLayout.LayoutParams(0, -2, 1f))
                addView(label("▶", 21, cyan, true))
                setOnClickListener { onResume() }
            }
            page.addView(resume, sideMargins())
            page.addView(space(24))
        }

        page.addView(sectionTitle("FEATURED INTEL", "Curated discoveries from the REBEL universe"))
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
        page.addView(space(25))

        val fallbackTiles = listOf(
            RebelLiveTiles.Entry("GAMING", "Games, worlds and discoveries", "gaming.html", "🎮", ""),
            RebelLiveTiles.Entry("KART RACING", "3D kart racing in REBEL ARCADE", "kart-racing.html", "🏎", ""),
            RebelLiveTiles.Entry("ARCADE", "Quick games. Instant play.", "arcade.html", "▦", ""),
            RebelLiveTiles.Entry("MUSIC", "Listen, search and discover", "music.html", "♫", ""),
            RebelLiveTiles.Entry("REBEL LIVE", "Live experiences and destinations", "live.html", "◉", "")
        )
        page.addView(sectionTitle("LIVE MODULES", "Remote destinations • Synced when online"))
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
        page.addView(space(25))

        page.addView(sectionTitle("THE REBEL UNIVERSE", "Additional systems and experiences"))
        posterRail(listOf(
            Poster("WALLPAPERS", "HD / 4K Android backgrounds", "wallpapers.html", 0xff3a1d25.toInt()),
            Poster("REALMS", "Gaming worlds", "realms.html", 0xff3a1d25.toInt()),
            Poster("REELS", "Short-form video", "reels.html", 0xff25344b.toInt()),
            Poster("CREATOR", "Create and connect", "community.html", 0xff343024.toInt()),
            Poster("PHOTOS", "Visual stories", "photography.html", 0xff1d3b39.toInt()),
            Poster("CONNECT", "Private chat & calls", "connect.html", 0xff3b1c2a.toInt())
        )).also { page.addView(it) }
        page.addView(space(24))

        val utilities = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(16), dp(20), dp(16))
            background = hudPanel(0x1427d9ef)
            addView(label("▣  MY LIST", 10, white, true), LinearLayout.LayoutParams(0, -2, 1f))
            addView(label("⚙  SETTINGS", 10, cyan, true).apply { setOnClickListener { onSettings() } })
            addView(label("⋯  MORE", 10, cyan, true).apply { setPadding(dp(12), 0, 0, 0); setOnClickListener { onMore() } })
        }
        utilities.setOnClickListener { onFavorites() }
        page.addView(utilities, sideMargins())
        page.addView(space(18))
        page.addView(label("REBEL CINEMA  •  SYSTEM NOMINAL  •  2026", 7, muted, true).apply {
            gravity = Gravity.CENTER
            letterSpacing = .12f
        })
    }

    private data class Poster(val title: String, val subtitle: String, val url: String, val color: Int,
        val imageUrl: String? = null, val trailerQuery: String? = null, val category: String = "FEATURED",
        val year: String = "", val icon: String = "✦")

    private fun quickTile(icon: String, title: String, action: () -> Unit): View {
        return LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(dp(4), dp(8), dp(4), dp(7))
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                intArrayOf(0x1cffffff, 0x0dffffff)).apply {
                cornerRadius = dp(15).toFloat()
                setStroke(dp(1), 0x33ffffff)
            }
            isClickable = true
            isFocusable = true
            contentDescription = title
            addView(TextView(context).apply {
                text = icon
                textSize = if (icon.length > 2) 20f else 23f
                gravity = Gravity.CENTER
                setTextColor(palette.accent)
                typeface = Typeface.create("sans-serif", Typeface.BOLD)
            }, LinearLayout.LayoutParams(-1, dp(36)))
            addView(label(title, 8, white, true).apply {
                gravity = Gravity.CENTER
                letterSpacing = .07f
                maxLines = 1
            })
            setOnClickListener { action() }
            setOnFocusChangeListener { view, focused ->
                view.animate().scaleX(if (focused) 1.035f else 1f)
                    .scaleY(if (focused) 1.035f else 1f)
                    .setDuration(140L).start()
            }
        }
    }

    private fun posterRail(items: List<Poster>): View {
        val row = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEach { item ->
            val poster = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(9), dp(9), dp(9), dp(11))
                background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                    intArrayOf(0xff142b39.toInt(), 0xff0b131d.toInt())).apply {
                    cornerRadius = dp(11).toFloat()
                    setStroke(dp(1), 0x6639cde8)
                }
                elevation = dp(4).toFloat()
                cameraDistance = dp(900).toFloat()
                val artworkFrame = FrameLayout(context).apply {
                    background = hudPanel(0x1839cde8)
                    clipToOutline = true
                    val artwork = android.widget.ImageView(context).apply {
                        scaleType = android.widget.ImageView.ScaleType.CENTER_CROP
                        setBackgroundColor(item.color)
                        contentDescription = item.title + " poster"
                        item.imageUrl?.let { RebelPosterLoader.load(it, this) }
                    }
                    addView(artwork, FrameLayout.LayoutParams(-1, -1))
                    addView(TextView(context).apply {
                        text = item.category
                        textSize = 7f
                        letterSpacing = .08f
                        typeface = Typeface.DEFAULT_BOLD
                        setTextColor(Color.WHITE)
                        setPadding(dp(6), dp(4), dp(6), dp(4))
                        background = GradientDrawable().apply {
                            setColor(0xcc07131d.toInt()); cornerRadius = dp(4).toFloat()
                        }
                    }, FrameLayout.LayoutParams(-2, -2, Gravity.TOP or Gravity.LEFT).apply {
                        setMargins(dp(6), dp(6), 0, 0)
                    })
                }
                addView(artworkFrame, LinearLayout.LayoutParams(-1, dp(158)))
                addView(space(9))
                addView(label(item.title, 12, white, true).apply { maxLines = 1 })
                addView(label(item.subtitle, 9, muted, false).apply {
                    setPadding(0, dp(4), 0, 0); maxLines = 2
                })
                setOnTouchListener { v, event ->
                    when (event.action) {
                        android.view.MotionEvent.ACTION_DOWN -> v.animate().scaleX(1.035f).scaleY(1.035f).translationZ(dp(9).toFloat()).setDuration(120).start()
                        android.view.MotionEvent.ACTION_UP, android.view.MotionEvent.ACTION_CANCEL -> v.animate().scaleX(1f).scaleY(1f).translationZ(0f).setDuration(170).start()
                    }
                    false
                }
                setOnClickListener { onNavigate(if (!item.trailerQuery.isNullOrBlank()) "rebel-browser.html?youtube=" + Uri.encode(item.trailerQuery) else item.url) }
            }
            row.addView(poster, LinearLayout.LayoutParams(dp(154), dp(224)).apply { rightMargin = dp(11) })
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setPadding(dp(20), dp(2), dp(20), dp(3))
            addView(row)
        }
    }

    private fun sectionTitle(title: String, subtitle: String) = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(20), 0, dp(20), dp(13))
        addView(label("◈  $title", 13, white, true).apply { letterSpacing = .06f })
        addView(label(subtitle, 9, muted, false).apply { setPadding(0, dp(5), 0, 0) })
    }

    private fun heroAction(text: String, primary: Boolean, action: () -> Unit) = TextView(context).apply {
        this.text = text
        textSize = 9f
        letterSpacing = .06f
        gravity = Gravity.CENTER
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        setTextColor(if (primary) Color.rgb(4, 16, 23) else cyan)
        background = GradientDrawable().apply {
            setColor(if (primary) cyan else 0x3323d8f4)
            cornerRadius = dp(7).toFloat()
            setStroke(dp(1), if (primary) 0xff9af1ff.toInt() else 0xaa43dfff.toInt())
        }
        setOnClickListener { action() }
    }

    private fun hudPanel(fill: Int) = GradientDrawable().apply {
        setColor(fill)
        cornerRadius = dp(9).toFloat()
        setStroke(dp(1), 0x6639cde8)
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
    private fun sideMargins() = LinearLayout.LayoutParams(-1, -2).apply { setMargins(dp(20), 0, dp(20), 0) }
    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}

/** Lightweight animated scanner overlay; runs only while attached to the visible home screen. */
private class HudScanner(context: Context, private val cyan: Int, private val red: Int) : View(context) {
    private val gridPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0x1e53dff2; strokeWidth = dp(1).toFloat() }
    private val ringPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = dp(1).toFloat() }
    private val sweepPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = dp(2).toFloat(); strokeCap = Paint.Cap.ROUND }
    private val linePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { strokeWidth = dp(1).toFloat() }
    private val bounds = RectF()
    private var running = false

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        running = true
        postInvalidateOnAnimation()
    }

    override fun onDetachedFromWindow() {
        running = false
        super.onDetachedFromWindow()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        if (w <= 0f || h <= 0f) return
        val step = dp(24).toFloat()
        var x = 0f
        while (x < w) { canvas.drawLine(x, 0f, x, h, gridPaint); x += step }
        var y = 0f
        while (y < h) { canvas.drawLine(0f, y, w, y, gridPaint); y += step }

        val cx = w * .78f
        val cy = h * .31f
        val radius = min(w, h) * .29f
        ringPaint.color = 0x5543dfff
        canvas.drawCircle(cx, cy, radius, ringPaint)
        ringPaint.color = 0x3343dfff
        canvas.drawCircle(cx, cy, radius * .72f, ringPaint)
        ringPaint.color = 0x2243dfff
        canvas.drawCircle(cx, cy, radius * .43f, ringPaint)
        linePaint.color = 0x5543dfff
        canvas.drawLine(cx - radius - dp(12), cy, cx + radius + dp(12), cy, linePaint)
        canvas.drawLine(cx, cy - radius - dp(12), cx, cy + radius + dp(12), linePaint)

        val phase = (SystemClock.uptimeMillis() % 4200L) / 4200f
        bounds.set(cx - radius, cy - radius, cx + radius, cy + radius)
        sweepPaint.color = cyan
        sweepPaint.alpha = 190
        canvas.drawArc(bounds, phase * 360f, 58f, false, sweepPaint)
        val pulse = .5f + .5f * kotlin.math.sin(phase * Math.PI * 2).toFloat()
        ringPaint.color = red
        ringPaint.alpha = (70 + pulse * 100).toInt()
        canvas.drawCircle(cx, cy, dp(5).toFloat() + pulse * dp(3), ringPaint)
        if (running && isAttachedToWindow) postInvalidateDelayed(48L)
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
