package com.therebelofficial.app

import android.app.Activity
import android.app.AlertDialog
import android.app.DownloadManager
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.DownloadListener
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {
    private lateinit var webView: WebView
    private lateinit var progress: ProgressBar
    private lateinit var root: LinearLayout
    private lateinit var contentFrame: FrameLayout
    private lateinit var homeView: RebelHomeView
    private var toolbarView: LinearLayout? = null
    private var bottomBarView: LinearLayout? = null
    private lateinit var favoriteButton: Button
    private var uploadCallback: ValueCallback<Array<Uri>>? = null
    private var customView: View? = null
    private var customViewCallback: WebChromeClient.CustomViewCallback? = null
    private val homeUrl = "https://rebelbihta.github.io/-rebel-official/index.html"
    private val baseUrl = "https://rebelbihta.github.io/-rebel-official/"
    private val siteHost = "rebelbihta.github.io"
    private val chooserRequest = 4102
    private val prefs by lazy { getSharedPreferences("rebel_app_v2", MODE_PRIVATE) }
    private val red = Color.rgb(225, 29, 42)
    private val dark = Color.rgb(9, 9, 11)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = dark
        window.navigationBarColor = dark
        window.decorView.systemUiVisibility = 0

        root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(dark)
        }
        val toolbar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(14), dp(8), dp(10), dp(8))
            setBackgroundColor(Color.rgb(15, 15, 18))
        }
        val brand = TextView(this).apply {
            text = "REBEL  /  OFFICIAL"
            textSize = 15f
            setTextColor(Color.WHITE)
            typeface = Typeface.DEFAULT_BOLD
            letterSpacing = 0.04f
        }
        toolbar.addView(brand, LinearLayout.LayoutParams(0, dp(44), 1f))
        toolbarView = toolbar
        val back = smallButton("‹")
        back.setOnClickListener { handleBack() }
        toolbar.addView(back)
        favoriteButton = smallButton("☆")
        favoriteButton.setOnClickListener { toggleFavorite() }
        toolbar.addView(favoriteButton)
        root.addView(toolbar)

        progress = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply {
            max = 100
            progressTintList = android.content.res.ColorStateList.valueOf(red)
            progressBackgroundTintList = android.content.res.ColorStateList.valueOf(Color.rgb(35, 35, 38))
        }
        root.addView(progress, LinearLayout.LayoutParams(-1, dp(3)))

        contentFrame = FrameLayout(this)
        root.addView(contentFrame, LinearLayout.LayoutParams(-1, 0, 1f))

        webView = WebView(this)
        configureWebView()
        contentFrame.addView(webView, FrameLayout.LayoutParams(-1, -1))
        webView.visibility = View.GONE

        val bottom = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
            setPadding(dp(4), dp(5), dp(4), dp(5))
            setBackgroundColor(Color.rgb(15, 15, 18))
        }
        listOf(
            "HOME" to { showHome() },
            "MOVIES" to { openPage("movies.html") },
            "REELS" to { openPage("reels.html") },
            "TRAILERS" to { openPage("trailers.html") },
            "MORE" to { showMore() }
        ).forEach { item ->
            val b = Button(this).apply {
                text = item.first
                textSize = 9f
                isAllCaps = false
                setTextColor(if (item.first == "HOME") Color.WHITE else Color.LTGRAY)
                typeface = Typeface.DEFAULT_BOLD
                background = android.graphics.drawable.ColorDrawable(Color.TRANSPARENT)
                minHeight = dp(46)
                minWidth = 0
                setPadding(dp(2), 0, dp(2), 0)
                stateListAnimator = null
                setOnClickListener { item.second() }
            }
            bottom.addView(b, LinearLayout.LayoutParams(0, dp(48), 1f))
        }
        root.addView(bottom)
        bottomBarView = bottom
        setContentView(root)
        applyNativeTheme(prefs.getString("rebel_theme", "rebel-red") ?: "rebel-red")

        homeView = buildHomeView()
        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
            if (webView.url.isNullOrBlank()) showHome() else showWebView()
        } else {
            showHome()
        }
    }

    private fun configureWebView() {
        webView.settings.javaScriptEnabled = true
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)
        webView.settings.domStorageEnabled = true
        webView.settings.databaseEnabled = true
        webView.settings.mediaPlaybackRequiresUserGesture = true
        webView.settings.allowFileAccess = false
        webView.settings.allowContentAccess = true
        webView.settings.javaScriptCanOpenWindowsAutomatically = false
        webView.settings.setSupportMultipleWindows(false)
        webView.settings.setSupportZoom(true)
        webView.settings.builtInZoomControls = false
        webView.settings.cacheMode = android.webkit.WebSettings.LOAD_DEFAULT
        webView.settings.userAgentString = webView.settings.userAgentString + " REBELAndroidApp/2.0"

        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                progress.progress = newProgress
                progress.visibility = if (newProgress >= 100) View.GONE else View.VISIBLE
            }

            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                uploadCallback?.onReceiveValue(null)
                uploadCallback = filePathCallback
                val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "*/*"
                    putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("audio/*", "video/*", "image/*"))
                    putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                }
                return try {
                    startActivityForResult(Intent.createChooser(intent, "Choose media"), chooserRequest)
                    true
                } catch (_: Exception) {
                    uploadCallback = null
                    Toast.makeText(this@MainActivity, "File picker unavailable", Toast.LENGTH_SHORT).show()
                    false
                }
            }

            override fun onShowCustomView(view: View?, callback: CustomViewCallback?) {
                if (view == null) return
                if (customView != null) {
                    onHideCustomView()
                    return
                }
                customView = view
                customViewCallback = callback
                (window.decorView as ViewGroup).addView(
                    view,
                    ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
                )
                root.visibility = View.GONE
                window.decorView.systemUiVisibility =
                    View.SYSTEM_UI_FLAG_FULLSCREEN or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            }

            override fun onHideCustomView() {
                val view = customView ?: return
                (window.decorView as ViewGroup).removeView(view)
                customView = null
                customViewCallback?.onCustomViewHidden()
                customViewCallback = null
                root.visibility = View.VISIBLE
                window.decorView.systemUiVisibility = 0
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                // Embedded video providers stay inside WebView; top-level external links open externally.
                if (request.isForMainFrame == false) return false
                val host = uri.host?.lowercase().orEmpty()
                val trustedMediaHost = host == "bingr.st" || host.endsWith(".bingr.st") ||
                    host == "h5.inmoviebox.com" || host.endsWith(".inmoviebox.com")
                if (uri.scheme == "https" && (host == siteHost || trustedMediaHost)) return false
                if (uri.scheme == "http" || uri.scheme == "https") {
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, uri))
                    } catch (_: Exception) {
                        Toast.makeText(this@MainActivity, "No app can open this link", Toast.LENGTH_SHORT).show()
                    }
                    return true
                }
                return true
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                if (url != null && Uri.parse(url).host == siteHost) {
                    prefs.edit().putString("last_url", url)
                        .putString("last_title", view?.title?.takeIf { it.isNotBlank() } ?: "Continue your last page")
                        .apply()
                    injectThemePreference()
                    injectPlaybackResume()
                    updateFavoriteIcon()
                }
            }
        }

        webView.setDownloadListener(DownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            try {
                val name = android.webkit.URLUtil.guessFileName(url, contentDisposition, mimeType)
                val request = DownloadManager.Request(Uri.parse(url))
                request.setMimeType(mimeType)
                request.addRequestHeader("User-Agent", userAgent)
                CookieManager.getInstance().getCookie(url)?.let { request.addRequestHeader("Cookie", it) }
                request.setTitle(name)
                request.setDescription("Downloading from THE REBEL OFFICIAL")
                request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name)
                (getSystemService(DOWNLOAD_SERVICE) as DownloadManager).enqueue(request)
                Toast.makeText(this, "Download started — check notifications", Toast.LENGTH_SHORT).show()
            } catch (_: Exception) {
                Toast.makeText(this, "Download could not start", Toast.LENGTH_SHORT).show()
            }
        })
    }

    private fun buildHomeView(): RebelHomeView = RebelHomeView(
        this,
        onNavigate = { openPage(it) },
        onResume = {
            val url = prefs.getString("last_url", homeUrl) ?: homeUrl
            loadUrl(url)
        },
        onFavorites = { showFavorites() },
        onSettings = { showSettings() },
        lastTitle = prefs.getString("last_title", null)
    )

    private fun showHome() {
        webView.visibility = View.GONE
        progress.visibility = View.GONE
        if (homeView.parent == null) contentFrame.addView(homeView, FrameLayout.LayoutParams(-1, -1))
        homeView.visibility = View.VISIBLE
        favoriteButton.text = "☆"
    }

    private fun showWebView() {
        homeView.visibility = View.GONE
        webView.visibility = View.VISIBLE
        updateFavoriteIcon()
    }

    private fun openPage(path: String) {
        val url = if (path.startsWith("https://") || path.startsWith("http://")) path else baseUrl + path
        loadUrl(url)
    }

    private fun loadUrl(url: String) {
        showWebView()
        if (!isOnline()) Toast.makeText(this, "Offline — trying cached page", Toast.LENGTH_SHORT).show()
        webView.loadUrl(url)
    }


    private fun injectThemePreference() {
        val theme = (prefs.getString("rebel_theme", "rebel-red") ?: "rebel-red").replace(Regex("[^a-z-]"), "")
        val script = "try{localStorage.setItem('rebelThemeChoiceV1','" + theme + "');document.documentElement.setAttribute('data-rebel-theme','" + theme + "');if(window.RebelTheme){window.RebelTheme.apply('" + theme + "',localStorage.getItem('rebelGlassAccentV1')||'red');}}catch(e){}"
        webView.evaluateJavascript(script, null)
    }

    private fun injectPlaybackResume() {
        val script = """
            (function(){
              try {
                const key='rebel-media:'+location.pathname+location.search;
                document.querySelectorAll('video,audio').forEach(function(m){
                  m.addEventListener('loadedmetadata',function(){
                    const t=Number(localStorage.getItem(key)||0);
                    if(t>5 && (!m.duration || t<m.duration-8)){ try{m.currentTime=t;}catch(e){} }
                  },{once:true});
                  m.addEventListener('timeupdate',function(){
                    if(!m.paused && Number.isFinite(m.currentTime)) localStorage.setItem(key,String(Math.floor(m.currentTime)));
                  });
                  m.addEventListener('ended',function(){localStorage.removeItem(key);});
                });
              } catch(e) {}
            })();
        """.trimIndent()
        webView.evaluateJavascript(script, null)
    }

    private fun toggleFavorite() {
        val url = webView.url ?: return
        if (Uri.parse(url).host != siteHost) return
        val items = prefs.getStringSet("favorites", emptySet())?.toMutableSet() ?: mutableSetOf()
        if (items.contains(url)) {
            items.remove(url)
            Toast.makeText(this, "Removed from favourites", Toast.LENGTH_SHORT).show()
        } else {
            items.add(url)
            Toast.makeText(this, "Added to favourites", Toast.LENGTH_SHORT).show()
        }
        prefs.edit().putStringSet("favorites", items).apply()
        updateFavoriteIcon()
    }

    private fun updateFavoriteIcon() {
        val url = webView.url ?: return
        val items = prefs.getStringSet("favorites", emptySet()) ?: emptySet()
        favoriteButton.text = if (items.contains(url)) "★" else "☆"
    }

    private fun showFavorites() {
        val items = prefs.getStringSet("favorites", emptySet())?.toList()?.sorted() ?: emptyList()
        if (items.isEmpty()) {
            AlertDialog.Builder(this).setTitle("My Favourites")
                .setMessage("Your saved pages will appear here. Tap ☆ while browsing to save a page.")
                .setPositiveButton("OK", null).show()
            return
        }
        AlertDialog.Builder(this).setTitle("My Favourites")
            .setItems(items.map { Uri.parse(it).lastPathSegment ?: it }.toTypedArray()) { _, which ->
                loadUrl(items[which])
            }.setNegativeButton("Close", null).show()
    }

    private fun showSettings() {
        val options = arrayOf("Choose app theme", "My Favourites", "Reload current page", "Clear cached website files", "About REBEL OFFICIAL")
        AlertDialog.Builder(this).setTitle("App Settings")
            .setItems(options) { _, which ->
                when (which) {
                    0 -> showThemeChooser()
                    1 -> showFavorites()
                    2 -> if (webView.visibility == View.VISIBLE) webView.reload() else showHome()
                    3 -> {
                        webView.clearCache(true)
                        Toast.makeText(this, "Website cache cleared", Toast.LENGTH_SHORT).show()
                    }
                    4 -> AlertDialog.Builder(this).setTitle("THE REBEL OFFICIAL")
                        .setMessage("Premium entertainment app\nVersion 2.2.0\nMovies • Music • Gaming • Creator Universe")
                        .setPositiveButton("OK", null).show()
                }
            }.setNegativeButton("Close", null).show()
    }


    private fun showThemeChooser() {
        val ids = arrayOf("rebel-red", "royal-gold", "cyber-neon", "midnight", "pure-light", "emerald", "liquid-glass")
        val names = arrayOf("REBEL RED", "ROYAL GOLD", "CYBER NEON", "MIDNIGHT", "PURE LIGHT", "EMERALD", "LIQUID GLASS")
        val selected = prefs.getString("rebel_theme", "rebel-red") ?: "rebel-red"
        val checked = ids.indexOf(selected).coerceAtLeast(0)
        AlertDialog.Builder(this).setTitle("REBEL Theme Studio")
            .setSingleChoiceItems(names, checked) { dialog, which ->
                val theme = ids[which]
                prefs.edit().putString("rebel_theme", theme).apply()
                applyNativeTheme(theme)
                if (::webView.isInitialized) {
                    webView.evaluateJavascript("localStorage.setItem('rebelThemeChoiceV1','" + theme + "');document.documentElement.setAttribute('data-rebel-theme','" + theme + "');", null)
                }
                Toast.makeText(this, names[which] + " theme saved", Toast.LENGTH_SHORT).show()
                dialog.dismiss()
            }
            .setNegativeButton("Close", null)
            .show()
    }

    private fun applyNativeTheme(theme: String) {
        val bg = when (theme) {
            "royal-gold" -> Color.rgb(12, 11, 9)
            "cyber-neon" -> Color.rgb(9, 8, 23)
            "midnight" -> Color.rgb(16, 18, 22)
            "pure-light" -> Color.rgb(244, 245, 247)
            "emerald" -> Color.rgb(7, 18, 15)
            "liquid-glass" -> Color.rgb(8, 11, 18)
            else -> Color.rgb(9, 9, 11)
        }
        val accent = when (theme) {
            "royal-gold" -> Color.rgb(199, 154, 59)
            "cyber-neon" -> Color.rgb(139, 92, 246)
            "midnight" -> Color.rgb(174, 184, 197)
            "pure-light" -> Color.rgb(213, 31, 53)
            "emerald" -> Color.rgb(16, 166, 106)
            "liquid-glass" -> Color.rgb(169, 216, 255)
            else -> Color.rgb(225, 29, 42)
        }
        val foreground = if (theme == "pure-light") Color.rgb(25, 27, 32) else Color.WHITE
        window.statusBarColor = bg
        window.navigationBarColor = bg
        window.decorView.systemUiVisibility = if (theme == "pure-light") View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR else 0
        root.setBackgroundColor(bg)
        toolbarView?.setBackgroundColor(bg)
        bottomBarView?.setBackgroundColor(bg)
        progress.progressTintList = android.content.res.ColorStateList.valueOf(accent)
        favoriteButton.setTextColor(foreground)
        if (::homeView.isInitialized) homeView.setBackgroundColor(bg)
    }

    private fun showMore() {
        val options = arrayOf("REBEL LIVE · TV & CRICKET", "REBEL STREAM", "Trailers", "Anime", "REELS", "Gaming", "Arcade", "Music", "Realms", "Photography", "Quotes", "Creator Studio", "My Favourites", "Settings")
        AlertDialog.Builder(this).setTitle("Explore REBEL")
            .setItems(options) { _, which ->
                when (which) {
                    0 -> openPage("live.html")
                    1 -> openPage("rebel-stream.html")
                    2 -> openPage("trailers.html")
                    3 -> openPage("anime.html")
                    4 -> openPage("reels.html")
                    5 -> openPage("gaming.html")
                    6 -> openPage("arcade.html")
                    7 -> openPage("music.html")
                    8 -> openPage("realms.html")
                    9 -> openPage("photography.html")
                    10 -> openPage("quotes.html")
                    11 -> openPage("creator-studio.html")
                    12 -> showFavorites()
                    13 -> showSettings()
                }
            }.setNegativeButton("Close", null).show()
    }

    private fun handleBack() {
        if (customView != null) {
            exitCustomView()
        } else if (webView.visibility == View.VISIBLE && webView.canGoBack()) {
            webView.goBack()
        } else {
            showHome()
        }
    }

    private fun exitCustomView() {
        val view = customView ?: return
        (window.decorView as ViewGroup).removeView(view)
        customView = null
        customViewCallback?.onCustomViewHidden()
        customViewCallback = null
        root.visibility = View.VISIBLE
        window.decorView.systemUiVisibility = 0
    }

    @Deprecated("Deprecated Android callback retained for broad device compatibility")
    override fun onBackPressed() {
        handleBack()
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == chooserRequest) {
            val result = if (resultCode == Activity.RESULT_OK) {
                data?.clipData?.let { clip ->
                    Array(clip.itemCount) { i -> clip.getItemAt(i).uri }
                } ?: data?.data?.let { arrayOf(it) }
            } else null
            uploadCallback?.onReceiveValue(result)
            uploadCallback = null
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        if (::webView.isInitialized) webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    override fun onDestroy() {
        uploadCallback?.onReceiveValue(null)
        if (::webView.isInitialized) {
            webView.stopLoading()
            webView.destroy()
        }
        super.onDestroy()
    }

    private fun isOnline(): Boolean {
        val manager = getSystemService(CONNECTIVITY_SERVICE) as ConnectivityManager
        val network = manager.activeNetwork ?: return false
        val capabilities = manager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    private fun smallButton(label: String): Button = Button(this).apply {
        text = label
        textSize = 20f
        isAllCaps = false
        setTextColor(Color.WHITE)
        background = GradientDrawable().apply {
            setColor(Color.rgb(34, 24, 27))
            cornerRadius = dp(12).toFloat()
            setStroke(dp(1), Color.rgb(80, 38, 44))
        }
        minWidth = dp(42)
        minHeight = dp(42)
        stateListAnimator = null
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
