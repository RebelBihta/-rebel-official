package com.therebelofficial.app

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

class RebelHomeView(
    context: Context,
    private val onNavigate: (String) -> Unit,
    private val onResume: () -> Unit,
    private val onFavorites: () -> Unit,
    private val onSettings: () -> Unit,
    lastTitle: String?
) : ScrollView(context) {
    private val bg = Color.rgb(9, 9, 11)
    private val red = Color.rgb(225, 29, 42)
    private val muted = Color.rgb(160, 160, 170)

    init {
        setBackgroundColor(bg)
        isFillViewport = true
        val page = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(22), dp(20), dp(30))
        }
        addView(page)

        val eyebrow = text("THE REBEL OFFICIAL  /  PREMIUM", 11, red, true)
        page.addView(eyebrow)
        page.addView(text("YOUR WORLD.\nYOUR RULES.", 31, Color.WHITE, true).apply {
            setPadding(0, dp(10), 0, dp(8))
        })
        page.addView(text("Gaming • Movies • Music • Creator Universe", 13, muted, false))
        page.addView(space(20))

        val hero = panel()
        hero.addView(text("WELCOME TO THE REBEL UNIVERSE", 12, red, true))
        hero.addView(text("One app. Everything REBEL.", 21, Color.WHITE, true).apply {
            setPadding(0, dp(8), 0, dp(5))
        })
        hero.addView(text("Discover entertainment, launch games and enjoy your media in one place.", 13, muted, false))
        val explore = actionButton("EXPLORE MOVIES  →")
        explore.setOnClickListener { onNavigate("movies.html") }
        hero.addView(explore, matchWrap())
        page.addView(hero)
        page.addView(space(16))

        if (!lastTitle.isNullOrBlank()) {
            val resume = panel()
            resume.addView(text("PICK UP WHERE YOU LEFT OFF", 11, red, true))
            resume.addView(text(lastTitle, 17, Color.WHITE, true).apply { setPadding(0, dp(6), 0, dp(8)) })
            val resumeButton = actionButton("CONTINUE WATCHING  ▶")
            resumeButton.setOnClickListener { onResume() }
            resume.addView(resumeButton, matchWrap())
            page.addView(resume)
            page.addView(space(16))
        }

        page.addView(text("DISCOVER", 12, red, true))
        page.addView(text("Your entertainment hubs", 22, Color.WHITE, true).apply {
            setPadding(0, dp(5), 0, dp(12))
        })

        val rows = listOf(
            listOf("🎬  MOVIES & STREAM", "Movies, shows and REBEL STREAM", "movies.html"),
            listOf("🎵  REBEL MUSIC", "Audio, playlists and music pages", "music.html"),
            listOf("🎮  REBEL ARCADE", "Play games and explore the library", "arcade.html"),
            listOf("⚡  GAMING & REALMS", "Gaming hub and immersive realms", "gaming.html"),
            listOf("📸  PHOTOS & CREATOR", "Photography, profile and creator pages", "photography.html"),
            listOf("✦  QUOTES & COMMUNITY", "Quotes, social and community", "quotes.html")
        )
        rows.forEach { item ->
            val card = panel()
            card.addView(text(item[0], 16, Color.WHITE, true))
            card.addView(text(item[1], 12, muted, false).apply { setPadding(0, dp(5), 0, dp(10)) })
            val open = actionButton("OPEN  ↗")
            open.setOnClickListener { onNavigate(item[2]) }
            card.addView(open, matchWrap())
            page.addView(card)
            page.addView(space(10))
        }

        val utility = panel()
        utility.addView(text("YOUR APP", 11, red, true))
        val favorites = actionButton("★  MY FAVOURITES")
        favorites.setOnClickListener { onFavorites() }
        utility.addView(favorites, matchWrap())
        val settings = actionButton("⚙  APP SETTINGS")
        settings.setOnClickListener { onSettings() }
        utility.addView(settings, matchWrap())
        page.addView(utility)
        page.addView(space(18))
        page.addView(text("REBEL OFFICIAL  •  BUILT FOR ENTERTAINMENT", 10, muted, true).apply {
            gravity = Gravity.CENTER
        })
    }

    private fun panel(): LinearLayout = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(16), dp(16), dp(16), dp(16))
        background = GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            intArrayOf(Color.rgb(28, 17, 20), Color.rgb(17, 17, 20))
        ).apply {
            cornerRadius = dp(18).toFloat()
            setStroke(dp(1), Color.rgb(75, 35, 42))
        }
    }

    private fun actionButton(label: String): Button = Button(context).apply {
        text = label
        textSize = 12f
        setTextColor(Color.WHITE)
        isAllCaps = false
        typeface = Typeface.DEFAULT_BOLD
        background = GradientDrawable(
            GradientDrawable.Orientation.LEFT_RIGHT,
            intArrayOf(red, Color.rgb(145, 12, 29))
        ).apply { cornerRadius = dp(12).toFloat() }
        minHeight = dp(46)
        stateListAnimator = null
    }

    private fun text(value: String, size: Int, color: Int, bold: Boolean): TextView =
        TextView(context).apply {
            text = value
            textSize = size.toFloat()
            setTextColor(color)
            if (bold) typeface = Typeface.DEFAULT_BOLD
        }

    private fun space(height: Int) = View(context).apply {
        layoutParams = LinearLayout.LayoutParams(1, dp(height))
    }

    private fun matchWrap() = LinearLayout.LayoutParams(
        LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT
    ).apply { topMargin = dp(3) }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
