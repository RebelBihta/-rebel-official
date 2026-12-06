package com.therebelofficial.app

import android.animation.ArgbEvaluator
import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.View
import android.view.animation.DecelerateInterpolator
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
        "pure-light" -> Color.rgb(244, 245, 247)
        "royal-gold" -> Color.rgb(12, 11, 9)
        "cyber-neon" -> Color.rgb(9, 8, 23)
        "midnight" -> Color.rgb(16, 18, 22)
        "emerald" -> Color.rgb(7, 18, 15)
        "liquid-glass" -> Color.rgb(8, 11, 18)
        else -> Color.rgb(5, 6, 9)
    }
    private val red = when (theme) {
        "royal-gold" -> Color.rgb(199, 154, 59)
        "cyber-neon" -> Color.rgb(139, 92, 246)
        "midnight" -> Color.rgb(174, 184, 197)
        "pure-light" -> Color.rgb(213, 31, 53)
        "emerald" -> Color.rgb(16, 166, 106)
        "liquid-glass" -> Color.rgb(169, 216, 255)
        else -> Color.rgb(229, 9, 20)
    }
    private val muted = if (theme == "pure-light") Color.rgb(88, 93, 103) else Color.rgb(170, 171, 180)
    private val white = if (theme == "pure-light") Color.rgb(25, 27, 32) else Color.WHITE
    private val heroStart = when (theme) {
        "royal-gold" -> 0xff493512.toInt()
        "cyber-neon" -> 0xff39205f.toInt()
        "midnight" -> 0xff35404f.toInt()
        "pure-light" -> 0xffffe5e8.toInt()
        "emerald" -> 0xff124b37.toInt()
        "liquid-glass" -> 0xff16415b.toInt()
        else -> 0xff5b101b.toInt()
    }
    private val heroMid = when (theme) {
        "royal-gold" -> 0xff241b0b.toInt()
        "cyber-neon" -> 0xff1c1735.toInt()
        "midnight" -> 0xff202630.toInt()
        "pure-light" -> 0xfffff4f5.toInt()
        "emerald" -> 0xff10271f.toInt()
        "liquid-glass" -> 0xff142331.toInt()
        else -> 0xff24101a.toInt()
    }
    private val motionAnimators = mutableListOf<ValueAnimator>()

    init {
        setBackgroundColor(ink)
        isFillViewport = true
        clipToPadding = false

        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(ink)
            setPadding(0, 0, 0, dp(28))
        }
        addView(page)

        // Streaming-style top bar
        val top = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(18), dp(14), dp(18), dp(12))
            setBackgroundColor(0xff090a0d.toInt())
        }
        top.addView(label("REBEL", 24, red, true).apply { letterSpacing = .04f })
        top.addView(label(" STREAM", 18, white, true))
        val spacer = View(context)
        top.addView(spacer, LinearLayout.LayoutParams(0, 1, 1f))
        top.addView(pill("PREMIUM EXPERIENCE", 0xff292026.toInt(), 0xffffc5ca.toInt()))
        page.addView(top)

        // Cinematic hero with continuously animated color sweep and rotating featured title.
        val hero = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(22), dp(34), dp(22), dp(24))
            background = gradient(intArrayOf(heroStart, heroMid, ink))
        }
        val eyebrow = label("NOW STREAMING  •  REBEL ORIGINALS", 10, 0xffffaeb5.toInt(), true)
        hero.addView(eyebrow)
        hero.addView(space(18))
        val title = label("THE REBEL\nUNIVERSE", 39, white, true).apply {
            letterSpacing = -.035f
            setShadowLayer(dp(16).toFloat(), 0f, dp(4).toFloat(), 0x99e50914.toInt())
        }
        hero.addView(title)
        hero.addView(space(8))
        val subtitle = label("Movies. Series. Anime. Trailers. All in one cinematic destination.", 13, 0xffe2d9dc.toInt(), false)
        hero.addView(subtitle)
        hero.addView(space(18))
        val actions = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        actions.addView(actionButton("▶  EXPLORE NOW", true) { onNavigate("movies.html") })
        actions.addView(spaceWidth(10))
        actions.addView(actionButton("TRAILERS  ↗", false) { onNavigate("trailers.html") })
        hero.addView(actions)
        hero.addView(space(20))
        val dots = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        repeat(5) { i ->
            val dot = View(context).apply {
                background = GradientDrawable().apply {
                    shape = GradientDrawable.OVAL
                    setColor(if (i == 0) red else 0xff65565a.toInt())
                }
            }
            dots.addView(dot, LinearLayout.LayoutParams(dp(if (i == 0) 20 else 6), dp(6)).apply { rightMargin = dp(5) })
        }
        hero.addView(dots)
        page.addView(hero)
        animateHero(hero, title, subtitle, eyebrow)

        // Live cinematic ticker / trailer-style animated preview strip.
        val preview = LinearLayout(context).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(16), dp(13), dp(16), dp(13))
            background = GradientDrawable().apply {
                setColor(0xff141116.toInt())
                cornerRadius = dp(13).toFloat()
                setStroke(dp(1), 0xff45232a.toInt())
            }
        }
        val live = label("● LIVE PREVIEWS", 10, 0xffff5663.toInt(), true)
        preview.addView(live)
        preview.addView(spaceWidth(12))
        val bars = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        repeat(12) { i ->
            val bar = View(context).apply { setBackgroundColor(if (i % 3 == 0) red else 0xffa63a45.toInt()) }
            bars.addView(bar, LinearLayout.LayoutParams(dp(3), dp(5 + (i % 4) * 3)).apply { rightMargin = dp(3) })
            pulseBar(bar, i)
        }
        preview.addView(bars)
        preview.addView(spaceWidth(10))
        preview.addView(label("CINEMATIC MOTION • TAP TO WATCH", 9, muted, true))
        preview.setOnClickListener { onNavigate("trailers.html") }
        page.addView(preview, LinearLayout.LayoutParams(-1, dp(54)).apply {
            setMargins(dp(16), dp(14), dp(16), dp(20))
        })

        if (!lastTitle.isNullOrBlank()) {
            page.addView(sectionHeading("CONTINUE WATCHING", "Pick up where you left off"))
            val resume = panel()
            resume.addView(label("▶  CONTINUE YOUR JOURNEY", 10, 0xffff6872.toInt(), true))
            resume.addView(label(lastTitle, 16, white, true).apply { setPadding(0, dp(8), 0, dp(12)) })
            resume.addView(actionButton("RESUME PLAYBACK", true) { onResume() })
            page.addView(resume, sideMargins())
            page.addView(space(20))
        }

        page.addView(sectionHeading("TRENDING NOW", "Discover what is moving across REBEL"))
        page.addView(contentRail(listOf(
            listOf("01", "MOVIES", "Blockbusters & cinema", "movies.html"),
            listOf("02", "WEB SERIES", "Binge-worthy stories", "movies.html"),
            listOf("03", "ANIME", "Explore anime worlds", "anime.html"),
            listOf("04", "TRAILERS", "Watch previews", "trailers.html")
        )))
        page.addView(space(22))

        page.addView(sectionHeading("YOUR ENTERTAINMENT", "Explore every corner of the streaming universe"))
        page.addView(contentRail(listOf(
            listOf("05", "REBEL LIVE", "Cricket scores & live TV", "live.html"),
            listOf("06", "REBEL STREAM", "Your media hub", "rebel-stream.html"),
            listOf("07", "REELS ZONE", "Vertical video discovery", "reels.html"),
            listOf("08", "MUSIC", "Listen & discover", "music.html"),
            listOf("09", "CREATOR", "Stories and visuals", "photography.html")
        )))
        page.addView(space(22))

        page.addView(sectionHeading("MORE FROM REBEL", "Beyond entertainment"))
        val more = listOf(
            listOf("GAMING", "AAA gaming and immersive worlds", "gaming.html"),
            listOf("ARCADE", "Play and compete", "arcade.html"),
            listOf("LIVE TV & CRICKET", "Official scores and authorised streams", "live.html"),
            listOf("REALMS", "Explore REBEL worlds", "realms.html"),
            listOf("COMMUNITY", "Connect with the community", "community.html"),
            listOf("QUOTES", "Attitude, words and inspiration", "quotes.html")
        )
        more.forEach { item ->
            val tile = panel()
            tile.addView(label(item[0], 14, white, true))
            tile.addView(label(item[1], 11, muted, false).apply { setPadding(0, dp(5), 0, dp(9)) })
            tile.addView(label("EXPLORE  ↗", 10, 0xffffb0b6.toInt(), true))
            tile.setOnClickListener { onNavigate(item[2]) }
            page.addView(tile, sideMargins())
            page.addView(space(8))
        }

        val utility = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        utility.addView(actionButton("★  MY LIST", false) { onFavorites() }, LinearLayout.LayoutParams(0, dp(48), 1f))
        utility.addView(spaceWidth(8))
        utility.addView(actionButton("⚙  SETTINGS", false) { onSettings() }, LinearLayout.LayoutParams(0, dp(48), 1f))
        page.addView(utility, sideMargins())
        page.addView(space(22))
        page.addView(label("THE REBEL OFFICIAL  •  YOUR WORLD. YOUR RULES.", 9, 0xff777780.toInt(), true).apply {
            gravity = Gravity.CENTER
        })
    }

    private fun animateHero(view: View, title: TextView, subtitle: TextView, eyebrow: TextView) {
        val colors = arrayOf(
            intArrayOf(heroStart, heroMid, ink),
            intArrayOf(0xff172d43.toInt(), 0xff171a28.toInt(), ink),
            intArrayOf(0xff45260f.toInt(), 0xff21151a.toInt(), ink)
        )
        var index = 0
        val animator = ValueAnimator.ofFloat(0f, 1f).apply {
            duration = 6200
            repeatCount = ValueAnimator.INFINITE
            addUpdateListener {
                val f = it.animatedValue as Float
                val a = colors[index % colors.size]
                val b = colors[(index + 1) % colors.size]
                val mixed = IntArray(3) { n -> ArgbEvaluator().evaluate(f, a[n], b[n]) as Int }
                view.background = gradient(mixed)
            }
            addListener(object : android.animation.AnimatorListenerAdapter() {
                override fun onAnimationRepeat(animation: android.animation.Animator) { index = (index + 1) % colors.size }
            })
        }
        motionAnimators.add(animator)
        val features = listOf(
            Triple("THE REBEL\nUNIVERSE", "Movies. Series. Anime. Trailers. All in one cinematic destination.", "NOW STREAMING  •  REBEL ORIGINALS"),
            Triple("YOUR NEXT\nOBSESSION", "Discover stories, worlds and entertainment picked for your mood.", "DISCOVER SOMETHING NEW"),
            Triple("PRESS PLAY.\nFEEL MORE.", "A premium streaming experience built for the REBEL community.", "THE ENTERTAINMENT NEVER STOPS")
        )
        var feature = 0
        val ticker = ValueAnimator.ofFloat(0f, 1f).apply {
            duration = 5600
            repeatCount = ValueAnimator.INFINITE
            addUpdateListener { if ((it.animatedValue as Float) > .98f) {
                feature = (feature + 1) % features.size
                title.animate().alpha(0f).setDuration(180).withEndAction {
                    title.text = features[feature].first
                    subtitle.text = features[feature].second
                    eyebrow.text = features[feature].third
                    title.animate().alpha(1f).setDuration(320).start()
                }.start()
            } }
        }
        motionAnimators.add(ticker)
        view.tag = listOf(animator, ticker)
    }

    private fun pulseBar(view: View, seed: Int) {
        val animator = ValueAnimator.ofInt(dp(5 + seed % 4 * 3), dp(17 + seed % 3 * 4)).apply {
            duration = (420L + seed * 37L)
            repeatMode = ValueAnimator.REVERSE
            repeatCount = ValueAnimator.INFINITE
            interpolator = DecelerateInterpolator()
            addUpdateListener { view.layoutParams = view.layoutParams.apply { height = it.animatedValue as Int }; view.requestLayout() }
            startDelay = seed * 45L
        }
        motionAnimators.add(animator)
        view.tag = animator
    }

    private fun contentRail(items: List<List<String>>): View {
        val rail = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        items.forEachIndexed { index, item ->
            val card = LinearLayout(context).apply {
                orientation = LinearLayout.VERTICAL
                setPadding(dp(14), dp(14), dp(14), dp(13))
                background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
                    when (index % 4) {
                        0 -> intArrayOf(0xff4b111b.toInt(), 0xff171015.toInt())
                        1 -> intArrayOf(0xff182e42.toInt(), 0xff10141b.toInt())
                        2 -> intArrayOf(0xff423018.toInt(), 0xff15120f.toInt())
                        else -> intArrayOf(0xff302044.toInt(), 0xff121018.toInt())
                    }).apply {
                    cornerRadius = dp(15).toFloat()
                    setStroke(dp(1), 0xff3b3035.toInt())
                }
                addView(label(item[0], 10, 0xffffb2b8.toInt(), true))
                addView(label(item[1], 18, white, true).apply { setPadding(0, dp(15), 0, dp(5)) })
                addView(label(item[2], 10, muted, false))
                addView(space(15))
                addView(label("PLAY / EXPLORE  ▶", 9, white, true))
                setOnClickListener { onNavigate(item[3]) }
            }
            rail.addView(card, LinearLayout.LayoutParams(dp(190), dp(145)).apply { rightMargin = dp(10) })
            card.scaleX = .96f
            card.scaleY = .96f
            card.animate().scaleX(1f).scaleY(1f).setDuration(450L + index * 100L).start()
        }
        return HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            setPadding(dp(16), 0, dp(16), 0)
            addView(rail)
        }
    }

    private fun sectionHeading(title: String, subtitle: String) = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(18), 0, dp(18), dp(12))
        addView(label(title, 18, white, true))
        addView(label(subtitle, 11, muted, false).apply { setPadding(0, dp(4), 0, 0) })
    }

    private fun panel() = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(15), dp(14), dp(15), dp(14))
        background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
            intArrayOf(0xff20151b.toInt(), 0xff101116.toInt())).apply {
            cornerRadius = dp(14).toFloat()
            setStroke(dp(1), 0xff38262c.toInt())
        }
        elevation = dp(4).toFloat()
    }

    private fun actionButton(text: String, primary: Boolean, action: () -> Unit) = TextView(context).apply {
        this.text = text
        textSize = 10f
        typeface = Typeface.create("sans-serif", Typeface.BOLD)
        gravity = Gravity.CENTER
        setTextColor(white)
        setPadding(dp(13), dp(13), dp(13), dp(13))
        background = GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
            if (primary) intArrayOf(0xffe50914.toInt(), 0xff9f0710.toInt()) else intArrayOf(0xff242126.toInt(), 0xff141419.toInt())).apply {
            cornerRadius = dp(9).toFloat()
            if (!primary) setStroke(dp(1), 0xff503039.toInt())
        }
        setOnClickListener { animate().scaleX(.96f).scaleY(.96f).setDuration(80).withEndAction {
            animate().scaleX(1f).scaleY(1f).setDuration(100).start()
            action()
        }.start() }
    }

    private fun pill(text: String, bg: Int, fg: Int) = TextView(context).apply {
        this.text = text
        textSize = 8f
        typeface = Typeface.DEFAULT_BOLD
        setTextColor(fg)
        setPadding(dp(9), dp(7), dp(9), dp(7))
        background = GradientDrawable().apply { setColor(bg); cornerRadius = dp(30).toFloat() }
    }

    private fun gradient(colors: IntArray) = GradientDrawable(GradientDrawable.Orientation.TL_BR, colors).apply {
        cornerRadius = dp(0).toFloat()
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
    private fun sideMargins() = LinearLayout.LayoutParams(-1, -2).apply { setMargins(dp(16), 0, dp(16), 0) }
    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        motionAnimators.forEach { if (!it.isStarted) it.start() }
    }

    override fun onDetachedFromWindow() {
        motionAnimators.forEach { it.cancel() }
        super.onDetachedFromWindow()
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
