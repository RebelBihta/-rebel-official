package com.therebelofficial.app

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import kotlin.math.abs

class RebelHomeView(
    context: Context,
    private val onNavigate: (String) -> Unit,
    private val onResume: () -> Unit,
    private val onFavorites: () -> Unit,
    private val onSettings: () -> Unit,
    lastTitle: String?
) : ScrollView(context) {
    private val ink = Color.rgb(7, 8, 12)
    private val red = Color.rgb(235, 39, 55)
    private val gold = Color.rgb(222, 190, 126)
    private val muted = Color.rgb(166, 166, 180)

    init {
        setBackgroundColor(ink)
        isFillViewport = true
        clipToPadding = false
        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(18), dp(18), dp(30))
        }
        addView(page)

        page.addView(row {
            addView(label("THE REBEL OFFICIAL", 11, gold, true), LinearLayout.LayoutParams(0, dp(34), 1f))
            addView(pill("V16  •  CINEMATIC", red))
        })
        page.addView(label("ENTER YOUR", 13, muted, true).apply { setPadding(0, dp(16), 0, 0) })
        page.addView(label("REBEL\nUNIVERSE.", 39, Color.WHITE, true).apply {
            letterSpacing = -0.045f
            setShadowLayer(dp(18).toFloat(), 0f, dp(5).toFloat(), 0x88e51e36.toInt())
            setPadding(0, dp(2), 0, dp(5))
        })
        page.addView(label("AAA gaming, movies and your creator universe — one destination.", 13, muted, false))
        page.addView(space(20))

        val hero = premiumPanel(
            intArrayOf(Color.rgb(67, 13, 27), Color.rgb(28, 13, 22), Color.rgb(12, 13, 19)),
            gold
        )
        hero.addView(label("✦  THE EXPERIENCE", 10, gold, true))
        hero.addView(label("NOT JUST AN APP.\nA WHOLE UNIVERSE.", 24, Color.WHITE, true).apply {
            setPadding(0, dp(10), 0, dp(7))
            setShadowLayer(dp(12).toFloat(), 0f, dp(3).toFloat(), 0x99ed233b.toInt())
        })
        hero.addView(label("Movies • Gaming • Music • Creator life", 12, 0xffd7cbd0.toInt(), false))
        hero.addView(space(15))
        hero.addView(primaryButton("EXPLORE REBEL CINEMA  ▶") { onNavigate("movies.html") }, matchWrap())
        hero.addView(space(9))
        hero.addView(primaryButton("ENTER AAA GAMING  ✦") { onNavigate("gaming.html") }, matchWrap())
        page.addView(tilt(hero))
        page.addView(space(15))

        if (!lastTitle.isNullOrBlank()) {
            val resume = premiumPanel(intArrayOf(0xff20202a.toInt(), 0xff111116.toInt()), red)
            resume.addView(label("CONTINUE YOUR JOURNEY", 10, gold, true))
            resume.addView(label(lastTitle, 16, Color.WHITE, true).apply { setPadding(0, dp(7), 0, dp(10)) })
            resume.addView(primaryButton("RESUME  ▶") { onResume() }, matchWrap())
            page.addView(tilt(resume))
            page.addView(space(20))
        }

        page.addView(sectionTitle("YOUR WORLDS", "Choose a destination"))
        val rail = LinearLayout(context).apply { orientation = LinearLayout.HORIZONTAL }
        val hubs = listOf(
            listOf("01", "CINEMA", "Movies • Shows • Anime", "movies.html"),
            listOf("02", "AAA GAMING", "Trailers • Games • Worlds", "gaming.html"),
            listOf("03", "ARCADE", "Play • Compete • Explore", "arcade.html"),
            listOf("04", "REALMS", "Enter immersive worlds", "realms.html")
        )
        hubs.forEachIndexed { index, item ->
            val colors = when (index) {
                0 -> intArrayOf(0xff571321.toInt(), 0xff1a1018.toInt())
                1 -> intArrayOf(0xff17374a.toInt(), 0xff10151d.toInt())
                2 -> intArrayOf(0xff49321a.toInt(), 0xff17130f.toInt())
                else -> intArrayOf(0xff30204f.toInt(), 0xff11101b.toInt())
            }
            val card = premiumPanel(colors, if (index == 2) gold else red)
            card.minimumWidth = dp(224)
            card.addView(label(item[0], 10, gold, true))
            card.addView(label(item[1], 22, Color.WHITE, true).apply { setPadding(0, dp(13), 0, dp(5)) })
            card.addView(label(item[2], 11, muted, false))
            card.addView(space(14))
            card.addView(label("OPEN WORLD  ↗", 10, Color.WHITE, true))
            card.setOnClickListener { onNavigate(item[3]) }
            rail.addView(tilt(card), LinearLayout.LayoutParams(dp(238), dp(164)).apply {
                rightMargin = dp(11)
            })
        }
        val horizontal = HorizontalScrollView(context).apply {
            isHorizontalScrollBarEnabled = false
            clipToPadding = false
            addView(rail)
        }
        page.addView(horizontal)
        page.addView(space(22))

        page.addView(sectionTitle("MORE FROM REBEL", "Your creator and community space"))
        val secondary = listOf(
            Triple("GAMING", "Gaming hub and immersive realms", "gaming.html"),
            Triple("PHOTOGRAPHY", "Photos, bikes and visual stories", "photography.html"),
            Triple("QUOTES", "Words, attitude and inspiration", "quotes.html"),
            Triple("MUSIC", "Listen • Discover • Repeat", "music.html"),
            Triple("COMMUNITY", "Connect with the REBEL universe", "community.html")
        )
        secondary.forEachIndexed { index, item ->
            val card = premiumPanel(
                intArrayOf(if (index % 2 == 0) 0xff1c1720.toInt() else 0xff141923.toInt(), 0xff0e1016.toInt()),
                if (index == 1) gold else red
            )
            card.addView(label(item.first, 14, Color.WHITE, true))
            card.addView(label(item.second, 11, muted, false).apply { setPadding(0, dp(5), 0, dp(10)) })
            card.addView(label("EXPLORE  ↗", 10, gold, true))
            card.setOnClickListener { onNavigate(item.third) }
            page.addView(tilt(card))
            page.addView(space(9))
        }

        val utilities = row {
            addView(utilityTile("★", "FAVOURITES") { onFavorites() }, LinearLayout.LayoutParams(0, dp(84), 1f))
            addView(View(context), LinearLayout.LayoutParams(dp(10), 1))
            addView(utilityTile("⚙", "SETTINGS") { onSettings() }, LinearLayout.LayoutParams(0, dp(84), 1f))
        }
        page.addView(utilities)
        page.addView(space(22))
        page.addView(label("THE REBEL OFFICIAL  •  YOUR WORLD. YOUR RULES.", 9, muted, true).apply {
            gravity = Gravity.CENTER
        })
    }

    private fun sectionTitle(title: String, subtitle: String): LinearLayout = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        addView(label(title, 19, Color.WHITE, true))
        addView(label(subtitle, 11, muted, false).apply { setPadding(0, dp(4), 0, dp(12)) })
    }

    private fun premiumPanel(colors: IntArray, stroke: Int): LinearLayout = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(16), dp(16), dp(16), dp(16))
        background = GradientDrawable(GradientDrawable.Orientation.TL_BR, colors).apply {
            cornerRadius = dp(20).toFloat()
            setStroke(dp(1), (stroke and 0x00ffffff) or 0x66000000)
        }
        elevation = dp(12).toFloat()
        clipToPadding = false
    }

    private fun tilt(view: View): View {
        view.cameraDistance = dp(900).toFloat()
        view.setOnTouchListener { v, event ->
            when (event.action) {
                MotionEvent.ACTION_DOWN -> {
                    v.animate().cancel()
                    v.animate()
                        .scaleX(0.985f)
                        .scaleY(0.985f)
                        .translationZ(dp(22).toFloat())
                        .setDuration(90)
                        .start()
                    true
                }
                MotionEvent.ACTION_MOVE -> {
                    val nx = (event.x / v.width.coerceAtLeast(1) - 0.5f) * 2f
                    val ny = (event.y / v.height.coerceAtLeast(1) - 0.5f) * 2f
                    v.rotationY = nx * 8f
                    v.rotationX = -ny * 6f
                    true
                }
                MotionEvent.ACTION_UP -> {
                    v.animate()
                        .rotationX(0f)
                        .rotationY(0f)
                        .scaleX(1f)
                        .scaleY(1f)
                        .translationZ(dp(12).toFloat())
                        .setDuration(190)
                        .start()
                    v.performClick()
                    true
                }
                MotionEvent.ACTION_CANCEL -> {
                    v.animate()
                        .rotationX(0f)
                        .rotationY(0f)
                        .scaleX(1f)
                        .scaleY(1f)
                        .translationZ(dp(12).toFloat())
                        .setDuration(190)
                        .start()
                    true
                }
                else -> true
            }
        }
        return view
    }

    private fun utilityTile(symbol: String, title: String, action: () -> Unit): View =
        premiumPanel(intArrayOf(0xff29202a.toInt(), 0xff111117.toInt()), gold).apply {
            gravity = Gravity.CENTER
            addView(label(symbol, 21, gold, true).apply { gravity = Gravity.CENTER })
            addView(label(title, 10, Color.WHITE, true).apply { gravity = Gravity.CENTER; setPadding(0, dp(5), 0, 0) })
            setOnClickListener { action() }
        }

    private fun primaryButton(text: String, action: () -> Unit): TextView =
        label(text, 11, Color.WHITE, true).apply {
            gravity = Gravity.CENTER
            setPadding(dp(14), dp(14), dp(14), dp(14))
            background = GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                intArrayOf(0xfff13b4c.toInt(), 0xff9c1024.toInt())).apply { cornerRadius = dp(12).toFloat() }
            elevation = dp(7).toFloat()
            setOnClickListener { action() }
        }

    private fun pill(value: String, color: Int): TextView = label(value, 9, Color.WHITE, true).apply {
        setPadding(dp(10), dp(8), dp(10), dp(8))
        background = GradientDrawable().apply {
            setColor(0x33222222)
            cornerRadius = dp(30).toFloat()
            setStroke(dp(1), color)
        }
    }

    private fun row(block: LinearLayout.() -> Unit) = LinearLayout(context).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER_VERTICAL
        block()
    }

    private fun label(value: String, size: Int, color: Int, bold: Boolean): TextView =
        TextView(context).apply {
            text = value
            textSize = size.toFloat()
            setTextColor(color)
            if (bold) typeface = Typeface.create("sans-serif", Typeface.BOLD)
            includeFontPadding = true
        }

    private fun space(height: Int) = View(context).apply {
        layoutParams = LinearLayout.LayoutParams(1, dp(height))
    }

    private fun matchWrap() = LinearLayout.LayoutParams(
        LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT
    ).apply { topMargin = dp(3) }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
