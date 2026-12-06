package com.therebelofficial.app

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.View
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
    private val ink = when (theme) {
        "pure-light" -> 0xfff4f5f7.toInt()
        "royal-gold" -> 0xff0c0b09.toInt()
        "cyber-neon" -> 0xff090817.toInt()
        "midnight" -> 0xff101216.toInt()
        "emerald" -> 0xff07120f.toInt()
        "liquid-glass" -> 0xff080b12.toInt()
        else -> 0xff08090c.toInt()
    }
    private val panelColor = when (theme) {
        "pure-light" -> 0xffffffff.toInt()
        else -> 0xff14161c.toInt()
    }
    private val accent = when (theme) {
        "royal-gold" -> 0xffc79a3b.toInt()
        "cyber-neon" -> 0xff8b5cf6.toInt()
        "midnight" -> 0xffaeb8c5.toInt()
        "pure-light" -> 0xffd51f35.toInt()
        "emerald" -> 0xff10a66a.toInt()
        "liquid-glass" -> 0xffa9d8ff.toInt()
        else -> 0xffe12635.toInt()
    }
    private val foreground = if (theme == "pure-light") 0xff191b20.toInt() else Color.WHITE
    private val muted = if (theme == "pure-light") 0xff68707d.toInt() else 0xffa3a7b1.toInt()
    private val stroke = if (theme == "pure-light") 0xffe3e5e9.toInt() else 0xff292d36.toInt()

    init {
        setBackgroundColor(ink)
        isFillViewport = true
        clipToPadding = false
        overScrollMode = View.OVER_SCROLL_NEVER

        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(ink)
            setPadding(0, 0, 0, dp(30))
        }
        addView(page)

        // Compact app identity header
        val header = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(18), dp(20), dp(15))
        }
        val logo = TextView(context).apply {
            text = "R"
            textSize = 20f
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            background = rounded(accent, dp(13))
        }
        header.addView(logo, LinearLayout.LayoutParams(dp(42), dp(42)))
        val identity = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(11), 0, 0, 0)
            addView(label("THE REBEL OFFICIAL", 14, this@RebelHomeView.foreground, true))
            addView(label("YOUR WORLD. YOUR RULES.", 9, muted, true).apply { letterSpacing = .12f })
        }
        header.addView(identity, LinearLayout.LayoutParams(0, -2, 1f))
        header.addView(pill("V 3.1", accent))
        page.addView(header)

        // Hero panel
        val hero = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(22), dp(25), dp(22), dp(22))
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                intArrayOf(heroColor(), heroDeep(), panelColor)).apply {
                cornerRadius = dp(22).toFloat()
                setStroke(dp(1), accent and 0x66ffffff)
            }
        }
        hero.addView(label("✦  THE ENTERTAINMENT UNIVERSE", 9, accent, true).apply { letterSpacing = .16f })
        hero.addView(space(14))
        hero.addView(label("ONE APP.\nENDLESS WORLDS.", 34, this@RebelHomeView.foreground, true).apply {
            letterSpacing = -.045f
            setLineSpacing(dp(1).toFloat(), 1f)
        })
        hero.addView(space(10))
        hero.addView(label("Movies, music, gaming and creator experiences — all in one place.", 12, muted, false).apply {
            setLineSpacing(dp(3).toFloat(), 1f)
        })
        hero.addView(space(20))
        val actions = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        actions.addView(actionButton("EXPLORE NOW  →", true) { onNavigate("movies.html") },
            LinearLayout.LayoutParams(0, dp(48), 1.2f))
        actions.addView(spaceWidth(9))
        actions.addView(actionButton("WATCH TRAILERS", false) { onNavigate("trailers.html") },
            LinearLayout.LayoutParams(0, dp(48), 1f))
        hero.addView(actions)
        val heroParams = LinearLayout.LayoutParams(-1, -2).apply {
            setMargins(dp(16), dp(4), dp(16), dp(18))
        }
        page.addView(hero, heroParams)

        // Quick access shortcuts
        page.addView(sectionHeading("QUICK ACCESS", "Jump straight into your favourites"))
        val quick = listOf(
            listOf("▶", "MOVIES", "Cinema & Goldmines", "movies.html"),
            listOf("♫", "MUSIC", "Listen & discover", "music.html"),
            listOf("⌘", "GAMING", "Games & worlds", "gaming.html"),
            listOf("▣", "ARCADE", "Play instantly", "arcade.html")
        )
        val quickRow = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        quick.forEachIndexed { index, item ->
            val tile = quickTile(item[0], item[1], item[2], index)
            quickRow.addView(tile, LinearLayout.LayoutParams(0, dp(116), 1f).apply {
                if (index < quick.lastIndex) rightMargin = dp(8)
            })
        }
        page.addView(quickRow, sideMargins())
        page.addView(space(24))

        if (!lastTitle.isNullOrBlank()) {
            page.addView(sectionHeading("PICK UP WHERE YOU LEFT OFF", "Your recent REBEL destination"))
            val resume = panel()
            resume.addView(label("CONTINUE WATCHING", 9, accent, true).apply { letterSpacing = .12f })
            resume.addView(label(lastTitle, 15, this@RebelHomeView.foreground, true).apply { setPadding(0, dp(8), 0, dp(12)) })
            resume.addView(actionButton("RESUME  →", true) { onResume() })
            page.addView(resume, sideMargins())
            page.addView(space(23))
        }

        page.addView(sectionHeading("DISCOVER REBEL", "Explore the entertainment collection"))
        page.addView(contentRail(listOf(
            listOf("01", "REBEL CINEMA", "Movies, blockbusters & Goldmines", "movies.html"),
            listOf("02", "ANIME ZONE", "Discover new worlds", "anime.html"),
            listOf("03", "TRAILERS", "Watch the latest previews", "trailers.html"),
            listOf("04", "REBEL LIVE", "Live updates & cricket", "live.html")
        )))
        page.addView(space(24))

        page.addView(sectionHeading("CREATE & CONNECT", "More ways to express yourself"))
        page.addView(contentRail(listOf(
            listOf("05", "REBEL STREAM", "Your media hub", "rebel-stream.html"),
            listOf("06", "REELS ZONE", "Short-form video", "reels.html"),
            listOf("07", "PHOTOGRAPHY", "Visual stories", "photography.html"),
            listOf("08", "COMMUNITY", "Meet the REBEL community", "community.html")
        )))
        page.addView(space(24))

        page.addView(sectionHeading("YOUR ACCOUNT", "Personalise your app experience"))
        val utilities = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        utilities.addView(actionButton("☆  MY FAVOURITES", false) { onFavorites() },
            LinearLayout.LayoutParams(0, dp(48), 1f))
        utilities.addView(spaceWidth(9))
        utilities.addView(actionButton("⚙  SETTINGS", false) { onSettings() },
            LinearLayout.LayoutParams(0, dp(48), 1f))
        page.addView(utilities, sideMargins())
        page.addView(space(24))
        page.addView(label("THE REBEL OFFICIAL  •  BUILT FOR THE BOLD", 8, muted, true).apply {
            gravity = Gravity.CENTER
            letterSpacing = .12f
        })
    }

    private fun quickTile(icon: String, title: String, sub: String, index: Int): View {
        val colors = intArrayOf(0xff42141e.toInt(), 0xff172c42.toInt(), 0xff2c2047.toInt(), 0xff42331a.toInt())
        return LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(11), dp(12), dp(8), dp(10))
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                intArrayOf(colors[index], panelColor)).apply {
                cornerRadius = dp(14).toFloat()
                setStroke(dp(1), stroke)
            }
            addView(label(icon, 20, accent, true))
            addView(space(7))
            addView(label(title, 10, this@RebelHomeView.foreground, true))
            addView(label(sub, 8, muted, false).apply { setPadding(0, dp(3), 0, 0) })
            setOnClickListener { onNavigate(when (index) {
                0 -> "movies.html"; 1 -> "music.html"; 2 -> "gaming.html"; else -> "arcade.html"
            }) }
        }
    }

    private fun contentRail(items: List<List<String>>): View {
        val rail = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEachIndexed { index, item ->
            val card = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(15), dp(14), dp(14), dp(13))
                background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                    intArrayOf(railColor(index), panelColor)).apply {
                    cornerRadius = dp(16).toFloat()
                    setStroke(dp(1), stroke)
                }
                addView(label(item[0], 9, accent, true).apply { letterSpacing = .12f })
                addView(label(item[1], 15, this@RebelHomeView.foreground, true).apply { setPadding(0, dp(17), 0, dp(6)) })
                addView(label(item[2], 10, muted, false))
                addView(space(15))
                addView(label("OPEN COLLECTION  →", 8, accent, true))
                setOnClickListener { onNavigate(item[3]) }
            }
            rail.addView(card, LinearLayout.LayoutParams(dp(205), dp(145)).apply {
                rightMargin = dp(10)
            })
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            overScrollMode = View.OVER_SCROLL_NEVER
            setPadding(dp(16), 0, dp(16), 0)
            addView(rail)
        }
    }

    private fun sectionHeading(title: String, subtitle: String) = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(18), 0, dp(18), dp(12))
        addView(label(title, 14, this@RebelHomeView.foreground, true).apply { letterSpacing = .02f })
        addView(label(subtitle, 10, muted, false).apply { setPadding(0, dp(4), 0, 0) })
    }

    private fun panel() = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(16), dp(16), dp(16), dp(16))
        background = roundedPanel()
        elevation = dp(2).toFloat()
    }

    private fun actionButton(text: String, primary: Boolean, action: () -> Unit) = TextView(context).apply {
        this.text = text
        textSize = 9f
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        gravity = Gravity.CENTER
        letterSpacing = .04f
        setTextColor(Color.WHITE)
        setPadding(dp(9), dp(12), dp(9), dp(12))
        background = if (primary) GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
            intArrayOf(accent, accentDark())).apply {
            cornerRadius = dp(10).toFloat()
        } else GradientDrawable().apply {
            setColor(panelColor)
            cornerRadius = dp(10).toFloat()
            setStroke(dp(1), stroke)
        }
        setOnClickListener { action() }
    }

    private fun pill(text: String, color: Int) = TextView(context).apply {
        this.text = text
        textSize = 8f
        typeface = Typeface.DEFAULT_BOLD
        setTextColor(Color.WHITE)
        gravity = Gravity.CENTER
        setPadding(dp(10), dp(7), dp(10), dp(7))
        background = rounded(color, dp(30))
    }

    private fun rounded(color: Int, radius: Int) = GradientDrawable().apply {
        setColor(color)
        cornerRadius = radius.toFloat()
    }

    private fun roundedPanel() = GradientDrawable().apply {
        setColor(panelColor)
        cornerRadius = dp(15).toFloat()
        setStroke(dp(1), stroke)
    }

    private fun gradient(colors: IntArray) = GradientDrawable(GradientDrawable.Orientation.TL_BR, colors)

    private fun heroColor() = when (theme) {
        "royal-gold" -> 0xff493512.toInt()
        "cyber-neon" -> 0xff39205f.toInt()
        "midnight" -> 0xff35404f.toInt()
        "pure-light" -> 0xffffe5e8.toInt()
        "emerald" -> 0xff124b37.toInt()
        "liquid-glass" -> 0xff16415b.toInt()
        else -> 0xff5b101b.toInt()
    }

    private fun heroDeep() = when (theme) {
        "royal-gold" -> 0xff241b0b.toInt()
        "cyber-neon" -> 0xff1c1735.toInt()
        "midnight" -> 0xff202630.toInt()
        "pure-light" -> 0xfffff4f5.toInt()
        "emerald" -> 0xff10271f.toInt()
        "liquid-glass" -> 0xff142331.toInt()
        else -> 0xff24101a.toInt()
    }

    private fun accentDark() = when (theme) {
        "pure-light" -> 0xffa81325.toInt()
        "royal-gold" -> 0xff76531a.toInt()
        "cyber-neon" -> 0xff5424b8.toInt()
        "emerald" -> 0xff08734a.toInt()
        "liquid-glass" -> 0xff376a89.toInt()
        else -> 0xff8f101c.toInt()
    }

    private fun railColor(index: Int) = when (index % 4) {
        0 -> 0xff39141d.toInt()
        1 -> 0xff172a3c.toInt()
        2 -> 0xff2c2045.toInt()
        else -> 0xff3a2d18.toInt()
    }

    private fun label(value: String, size: Int, color: Int, bold: Boolean) = TextView(context).apply {
        text = value
        textSize = size.toFloat()
        setTextColor(color)
        if (bold) typeface = Typeface.create("sans-serif", Typeface.BOLD)
        includeFontPadding = true
    }

    private fun space(height: Int) = View(context).apply {
        layoutParams = LinearLayout.LayoutParams(1, dp(height))
    }

    private fun spaceWidth(width: Int) = View(context).apply {
        layoutParams = LinearLayout.LayoutParams(dp(width), 1)
    }

    private fun sideMargins() = LinearLayout.LayoutParams(-1, -2).apply {
        setMargins(dp(16), 0, dp(16), 0)
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
