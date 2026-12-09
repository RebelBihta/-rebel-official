package com.therebelofficial.app

import android.Manifest
import android.content.pm.PackageManager
import android.app.Activity
import android.app.AlertDialog
import android.app.DownloadManager
import android.content.Intent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.IntentFilter
import android.os.Build
import android.provider.Settings
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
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
import android.webkit.PermissionRequest
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.JavascriptInterface
import android.speech.RecognizerIntent
import android.speech.tts.TextToSpeech
import java.util.Locale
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
    private var brandMarkView: TextView? = null
    private var brandTitleView: TextView? = null
    private var brandSubtitleView: TextView? = null
    private val toolbarButtons = mutableListOf<Button>()
    private var selectedNavIndex = 0
    private var activePalette = RebelThemePalette.from("rebel-red")
    private lateinit var favoriteButton: Button
    private var uploadCallback: ValueCallback<Array<Uri>>? = null
    private var pendingWebPermission: PermissionRequest? = null
    private val webPermissionRequestCode = 4207
    private var customView: View? = null
    private var customViewCallback: WebChromeClient.CustomViewCallback? = null
    private var orientationBeforeVideoFullscreen: Int? = null
    private val homeUrl = "https://rebelbihta.github.io/-rebel-official/index.html"
    private val baseUrl = "https://rebelbihta.github.io/-rebel-official/"
    private val siteHost = "rebelbihta.github.io"
    private val chooserRequest = 4102
    private val aiVoiceRequestCode = 4208
    private val wakePermissionRequestCode = 4209
    private var wakeReceiverRegistered = false
    private val wakeReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            val text = intent?.getStringExtra(RebelWakeService.EXTRA_COMMAND).orEmpty()
            if (text.isNotBlank() && ::webView.isInitialized && Uri.parse(webView.url ?: "").path?.endsWith("/ai.html") == true) {
                prefs.edit().remove("rebel_wake_pending_text").apply()
                webView.post { webView.evaluateJavascript("window.REBEL_AI&&window.REBEL_AI.onNativeWakeCommand(${JSONObject.quote(text)});", null) }
            }
        }
    }
    private var rebelAiTts: TextToSpeech? = null
    private val prefs by lazy { getSharedPreferences("rebel_app_v2", MODE_PRIVATE) }
    private val red = Color.rgb(225, 29, 42)
    private var updateReceiverRegistered = false
    private var updateDownloadId = -1L
    private val updateReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != DownloadManager.ACTION_DOWNLOAD_COMPLETE) return
            val completedId = intent.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1L)
            if (completedId == updateDownloadId && completedId != -1L) installDownloadedUpdate(completedId)
        }
    }
    private val dark = Color.rgb(9, 9, 11)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = dark
        window.navigationBarColor = dark
        window.decorView.systemUiVisibility = immersiveFlags()

        root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(dark)
        }
        val toolbar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(14), dp(7), dp(12), dp(7))
            background = chromePanel(activePalette)
            elevation = dp(10).toFloat()
        }
        val brandMark = TextView(this).apply {
            text = "R"
            textSize = 16f
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            background = GradientDrawable().apply {
                setColor(red)
                cornerRadius = dp(13).toFloat()
            }
        }
        brandMarkView = brandMark
        toolbar.addView(brandMark, LinearLayout.LayoutParams(dp(36), dp(36)))
        val brandStack = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(8), 0, 0, 0)
            val brandTitle = TextView(this@MainActivity).apply {
                text = "THE REBEL OFFICIAL"
                textSize = 11f
                setTextColor(Color.WHITE)
                typeface = Typeface.create("sans-serif", Typeface.BOLD)
                letterSpacing = .045f
            }
            val brandSubtitle = TextView(this@MainActivity).apply {
                text = "ENTERTAINMENT  •  GAMING  •  MUSIC"
                textSize = 7f
                setTextColor(Color.rgb(158, 160, 170))
                letterSpacing = .08f
            }
            brandTitleView = brandTitle
            brandSubtitleView = brandSubtitle
            addView(brandTitle)
            addView(brandSubtitle)
        }
        toolbar.addView(brandStack, LinearLayout.LayoutParams(0, -2, 1f))
        toolbarView = toolbar
        val back = smallButton("‹")
        back.setOnClickListener { handleBack() }
        toolbar.addView(back)
        val search = smallButton("⌕")
        search.setOnClickListener { showSearchDialog() }
        toolbar.addView(search)
        favoriteButton = smallButton("☆")
        favoriteButton.setOnClickListener { toggleFavorite() }
        toolbar.addView(favoriteButton)
        root.addView(toolbar, LinearLayout.LayoutParams(-1, dp(58)).apply { setMargins(dp(10), dp(8), dp(10), dp(4)) })

        progress = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply {
            max = 100
            progressTintList = android.content.res.ColorStateList.valueOf(red)
            progressBackgroundTintList = android.content.res.ColorStateList.valueOf(Color.rgb(35, 35, 38))
        }
        root.addView(progress, LinearLayout.LayoutParams(-1, dp(2)))

        contentFrame = FrameLayout(this)
        root.addView(contentFrame, LinearLayout.LayoutParams(-1, 0, 1f))

        webView = WebView(this)
        rebelAiTts = TextToSpeech(this) { status -> if (status == TextToSpeech.SUCCESS) { val r = rebelAiTts?.setLanguage(Locale("hi", "IN")); val femaleVoice = rebelAiTts?.voices?.firstOrNull { it.locale.language == "hi" && Regex("female|woman|kalpana|lekha|swara|aarti|priya", RegexOption.IGNORE_CASE).containsMatchIn(it.name) }; if (femaleVoice != null) rebelAiTts?.voice = femaleVoice; if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) rebelAiTts?.setLanguage(Locale.US) } }
        configureWebView()
        contentFrame.addView(webView, FrameLayout.LayoutParams(-1, -1))
        webView.visibility = View.GONE

        val bottom = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
            setPadding(dp(7), dp(7), dp(7), dp(7))
            background = chromePanel(activePalette)
            elevation = dp(16).toFloat()
        }
        val navItems = listOf(
            Triple("⌂", "HOME", { showHome() }),
            Triple("▤", "EXPLORE", { openPage("movies.html") }),
            Triple("♫", "MUSIC", { openPage("music.html") }),
            Triple("▦", "ARCADE", { openPage("arcade.html") }),
            Triple("•••", "MORE", { showMore() })
        )
        navItems.forEachIndexed { index, item ->
            val selected = index == 0
            val nav = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER
                setPadding(dp(2), dp(4), dp(2), dp(4))
                background = GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                    if (selected) intArrayOf(activePalette.accentDeep, activePalette.accent) else intArrayOf(Color.TRANSPARENT, Color.TRANSPARENT)
                ).apply {
                    cornerRadius = dp(14).toFloat()
                    if (selected) setStroke(dp(1), Color.argb(145, 255, 255, 255))
                }
                addView(TextView(this@MainActivity).apply {
                    text = item.first
                    gravity = Gravity.CENTER
                    textSize = if (index == 4) 13f else 17f
                    setTextColor(if (selected) Color.WHITE else Color.rgb(145, 148, 158))
                    typeface = Typeface.DEFAULT_BOLD
                })
                addView(TextView(this@MainActivity).apply {
                    text = item.second
                    gravity = Gravity.CENTER
                    textSize = 7f
                    letterSpacing = .04f
                    setTextColor(if (selected) Color.WHITE else Color.rgb(145, 148, 158))
                    typeface = Typeface.create("sans-serif", Typeface.BOLD)
                })
                setOnClickListener {
                    selectedNavIndex = index
                    updateBottomNavigationTheme()
                    item.third.invoke()
                }
            }
            bottom.addView(nav, LinearLayout.LayoutParams(0, dp(52), 1f).apply { leftMargin = dp(2); rightMargin = dp(2);
                if (index > 0) leftMargin = dp(4)
            })
        }
        root.addView(bottom, LinearLayout.LayoutParams(-1, dp(66)).apply { setMargins(dp(12), dp(3), dp(12), dp(8)) })
        bottomBarView = bottom
        setContentView(root)
        registerUpdateDownloadReceiver()
        val wakeFilter = IntentFilter(RebelWakeService.ACTION_COMMAND)
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(wakeReceiver, wakeFilter, Context.RECEIVER_NOT_EXPORTED) else registerReceiver(wakeReceiver, wakeFilter)
        wakeReceiverRegistered = true
        updateDownloadId = prefs.getLong("rebel_update_download_id", -1L)
        applyNativeTheme(prefs.getString("rebel_theme", "rebel-red") ?: "rebel-red")

        homeView = buildHomeView()
        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
            if (webView.url.isNullOrBlank()) showHome() else showWebView()
        } else {
            showHome()
        }
        checkForAppUpdate(force = true)
    }

    private fun immersiveFlags(): Int =
        View.SYSTEM_UI_FLAG_FULLSCREEN or
        View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or
        View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY or
        View.SYSTEM_UI_FLAG_LAYOUT_STABLE or
        View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or
        View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus && customView == null) window.decorView.systemUiVisibility = immersiveFlags()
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
        webView.settings.userAgentString = webView.settings.userAgentString + " REBELAndroidApp/2.0 RebelApp/" + BuildConfig.VERSION_NAME
        webView.addJavascriptInterface(object {
            @JavascriptInterface fun speak(text: String) { runOnUiThread { if (Uri.parse(webView.url ?: "").let { it.host == siteHost && it.path?.endsWith("/ai.html") == true }) rebelAiTts?.speak(text.take(1500), TextToSpeech.QUEUE_FLUSH, null, "rebel-ai-response") } }
            @JavascriptInterface fun listen() { runOnUiThread { if (!Uri.parse(webView.url ?: "").let { it.host == siteHost && it.path?.endsWith("/ai.html") == true }) return@runOnUiThread; val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply { putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM); putExtra(RecognizerIntent.EXTRA_LANGUAGE, "hi-IN"); putExtra(RecognizerIntent.EXTRA_PROMPT, "REBEL AI se baat karein") }; try { startActivityForResult(intent, aiVoiceRequestCode) } catch (_: Exception) { Toast.makeText(this@MainActivity, "Voice input unavailable", Toast.LENGTH_SHORT).show() } } }
            @JavascriptInterface fun startAlwaysListen() { runOnUiThread { if (Uri.parse(webView.url ?: "").let { it.host == siteHost && it.path?.endsWith("/ai.html") == true }) startRebelWakeService() } }
            @JavascriptInterface fun stopAlwaysListen() { runOnUiThread { stopRebelWakeService() } }
            @JavascriptInterface fun isAlwaysListening(): Boolean = prefs.getBoolean("rebel_wake_enabled", false)
            @JavascriptInterface fun consumeWakeCommand(): String { val value = prefs.getString("rebel_wake_pending_text", "").orEmpty(); prefs.edit().remove("rebel_wake_pending_text").apply(); return value }
        }, "RebelNative")

        webView.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(request: PermissionRequest?) {
                val permissionRequest = request ?: return
                val origin = permissionRequest.origin
                val allowedOrigin = origin.scheme == "https" && origin.host == siteHost
                val requested = permissionRequest.resources.toSet()
                val allowedResources = setOf(
                    PermissionRequest.RESOURCE_AUDIO_CAPTURE,
                    PermissionRequest.RESOURCE_VIDEO_CAPTURE
                )
                if (!allowedOrigin || requested.isEmpty() || !allowedResources.containsAll(requested)) {
                    permissionRequest.deny()
                    return
                }
                val androidPermissions = mutableListOf<String>()
                if (PermissionRequest.RESOURCE_AUDIO_CAPTURE in requested) androidPermissions.add(Manifest.permission.RECORD_AUDIO)
                if (PermissionRequest.RESOURCE_VIDEO_CAPTURE in requested) androidPermissions.add(Manifest.permission.CAMERA)
                val missing = androidPermissions.filter { checkSelfPermission(it) != PackageManager.PERMISSION_GRANTED }
                if (missing.isEmpty()) {
                    permissionRequest.grant(requested.toTypedArray())
                } else {
                    pendingWebPermission?.deny()
                    pendingWebPermission = permissionRequest
                    requestPermissions(missing.toTypedArray(), webPermissionRequestCode)
                }
            }

            override fun onPermissionRequestCanceled(request: PermissionRequest?) {
                if (pendingWebPermission == request) pendingWebPermission = null
                request?.deny()
            }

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
                if (orientationBeforeVideoFullscreen == null) {
                    orientationBeforeVideoFullscreen = requestedOrientation
                }
                requestedOrientation = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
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
                restoreOrientationAfterVideoFullscreen()
                window.decorView.systemUiVisibility = immersiveFlags()
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                // Keep HTTPS custom links and their complete redirect chains inside REBEL.
                if (!request.isForMainFrame) return false
                when (uri.scheme?.lowercase()) {
                    "https" -> return false
                    "http" -> {
                        Toast.makeText(this@MainActivity, "Blocked insecure HTTP page. Use its HTTPS link.", Toast.LENGTH_LONG).show()
                        return true
                    }
                    "tel", "mailto", "sms", "geo" -> {
                        try { startActivity(Intent(Intent.ACTION_VIEW, uri)) }
                        catch (_: Exception) { Toast.makeText(this@MainActivity, "No compatible app found", Toast.LENGTH_SHORT).show() }
                        return true
                    }
                    else -> return true
                }
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                if (url != null && Uri.parse(url).host == siteHost) {
                    val pageTitle = view?.title?.takeIf { it.isNotBlank() } ?: "Continue your last page"
                    prefs.edit().putString("last_url", url)
                        .putString("last_title", pageTitle)
                        .apply()
                    saveRecentPage(url, pageTitle)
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


    private fun registerUpdateDownloadReceiver() {
        val filter = IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE)
        if (Build.VERSION.SDK_INT >= 33) {
            registerReceiver(updateReceiver, filter, Context.RECEIVER_NOT_EXPORTED)
        } else {
            @Suppress("DEPRECATION")
            registerReceiver(updateReceiver, filter)
        }
        updateReceiverRegistered = true
    }

    private fun checkForAppUpdate(force: Boolean = false) {
        if (!isOnline()) return
        val lastCheck = prefs.getLong("rebel_update_last_check", 0L)
        if (!force && System.currentTimeMillis() - lastCheck < 6L * 60L * 60L * 1000L) return
        prefs.edit().putLong("rebel_update_last_check", System.currentTimeMillis()).apply()

        Thread {
            try {
                val endpoint = URL(baseUrl + "app-update.json?ts=" + System.currentTimeMillis())
                val connection = (endpoint.openConnection() as HttpURLConnection).apply {
                    requestMethod = "GET"
                    connectTimeout = 7000
                    readTimeout = 7000
                    useCaches = false
                    setRequestProperty("Cache-Control", "no-cache")
                }
                if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                    connection.disconnect()
                    return@Thread
                }
                val metadata = connection.inputStream.bufferedReader().use { JSONObject(it.readText()) }
                connection.disconnect()
                val latestCode = metadata.optInt("versionCode", 0)
                val latestName = metadata.optString("versionName", "")
                val apkUrl = metadata.optString("apkUrl", "")
                val notes = metadata.optString("releaseNotes", "Performance improvements and fixes.")
                val forceUpdate = metadata.optBoolean("forceUpdate", false)
                val installMode = metadata.optString("installMode", "fresh-install")
                    .takeIf { it == "in-place" || it == "fresh-install" } ?: "fresh-install"
                if (latestCode > BuildConfig.VERSION_CODE &&
                    latestName.isNotBlank() &&
                    apkUrl.startsWith("https://github.com/RebelBihta/-rebel-official/releases/download/") &&
                    apkUrl.endsWith(".apk")
                ) {
                    runOnUiThread {
                        if (!isFinishing && !isDestroyed) showAppUpdateDialog(latestName, notes, apkUrl, installMode, forceUpdate)
                    }
                }
            } catch (_: Exception) {
                // Update checks are best-effort and must never block app startup.
            }
        }.start()
    }

    private fun showAppUpdateDialog(versionName: String, notes: String, apkUrl: String, installMode: String, forceUpdate: Boolean) {
        val installNotice = if (installMode == "in-place") {
            "Android will ask you to confirm the install. Your app data stays."
        } else {
            "Fresh install required: back up your data before replacing the app."
        }

        val panel = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(18), dp(17), dp(18), dp(14))
            background = GradientDrawable(
                GradientDrawable.Orientation.TL_BR,
                intArrayOf(Color.rgb(24, 18, 21), Color.rgb(10, 10, 13))
            ).apply {
                cornerRadius = dp(20).toFloat()
                setStroke(dp(1), Color.rgb(105, 39, 48))
            }
        }
        val header = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        val mark = TextView(this).apply {
            text = "R"
            textSize = 17f
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            typeface = Typeface.create("sans-serif-black", Typeface.BOLD)
            background = GradientDrawable().apply {
                setColor(red)
                cornerRadius = dp(10).toFloat()
            }
        }
        header.addView(mark, LinearLayout.LayoutParams(dp(34), dp(34)))
        val heading = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(10), 0, 0, 0)
            addView(TextView(this@MainActivity).apply {
                text = "REBEL UPDATE"
                textSize = 13f
                setTextColor(Color.WHITE)
                typeface = Typeface.create("sans-serif", Typeface.BOLD)
                letterSpacing = .08f
            })
            addView(TextView(this@MainActivity).apply {
                text = "A fresh experience is ready"
                textSize = 10f
                setTextColor(Color.rgb(160, 157, 164))
            })
        }
        header.addView(heading, LinearLayout.LayoutParams(0, -2, 1f))
        val version = TextView(this).apply {
            text = "V$versionName"
            textSize = 10f
            setTextColor(Color.rgb(255, 220, 224))
            typeface = Typeface.DEFAULT_BOLD
            setPadding(dp(9), dp(6), dp(9), dp(6))
            background = GradientDrawable().apply {
                setColor(Color.rgb(91, 25, 36))
                cornerRadius = dp(20).toFloat()
            }
        }
        header.addView(version)
        panel.addView(header)

        val divider = View(this).apply { setBackgroundColor(Color.rgb(111, 39, 49)) }
        panel.addView(divider, LinearLayout.LayoutParams(-1, dp(1)).apply {
            topMargin = dp(14)
            bottomMargin = dp(12)
        })
        panel.addView(TextView(this).apply {
            text = notes.ifBlank { "Performance improvements and fixes." }
            textSize = 12f
            setTextColor(Color.rgb(225, 223, 228))
            maxLines = 3
            ellipsize = android.text.TextUtils.TruncateAt.END
            setLineSpacing(dp(2).toFloat(), 1f)
        })
        panel.addView(TextView(this).apply {
            text = installNotice
            textSize = 10f
            setTextColor(Color.rgb(155, 153, 161))
            setPadding(0, dp(9), 0, 0)
            maxLines = 2
            ellipsize = android.text.TextUtils.TruncateAt.END
        })

        val dialog = AlertDialog.Builder(this)
            .setView(panel)
            .setPositiveButton(if (forceUpdate) "UPDATE NOW" else "DOWNLOAD") { _, _ ->
                queueUpdateApk(apkUrl, versionName, installMode)
            }
            .setCancelable(!forceUpdate)
            .apply { if (!forceUpdate) setNegativeButton("LATER", null) }
            .create()
        dialog.setOnShowListener {
            dialog.getButton(AlertDialog.BUTTON_POSITIVE)?.apply {
                setTextColor(Color.rgb(255, 255, 255))
                isAllCaps = true
                textSize = 12f
                typeface = Typeface.DEFAULT_BOLD
            }
            dialog.getButton(AlertDialog.BUTTON_NEGATIVE)?.apply {
                setTextColor(Color.rgb(170, 166, 174))
                isAllCaps = true
                textSize = 11f
            }
            dialog.window?.setBackgroundDrawableResource(android.R.color.transparent)
            dialog.window?.setLayout(
                (resources.displayMetrics.widthPixels * 0.90f).toInt().coerceAtMost(dp(380)),
                ViewGroup.LayoutParams.WRAP_CONTENT
            )
        }
        dialog.show()
    }

    private fun queueUpdateApk(apkUrl: String, versionName: String, installMode: String) {
        try {
            val request = DownloadManager.Request(Uri.parse(apkUrl)).apply {
                setTitle("THE REBEL OFFICIAL V$versionName")
                setDescription("Downloading the latest official REBEL app")
                setMimeType("application/vnd.android.package-archive")
                setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                setDestinationInExternalPublicDir(
                    Environment.DIRECTORY_DOWNLOADS,
                    "REBEL-OFFICIAL-V$versionName.apk"
                )
            }
            val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
            updateDownloadId = manager.enqueue(request)
            prefs.edit()
                .putLong("rebel_update_download_id", updateDownloadId)
                .putString("rebel_update_install_mode", installMode)
                .apply()
            Toast.makeText(this, "Update downloading — check notifications", Toast.LENGTH_LONG).show()
        } catch (_: Exception) {
            Toast.makeText(this, "Could not start the update download. Please try again.", Toast.LENGTH_LONG).show()
        }
    }

    private fun installDownloadedUpdate(downloadId: Long) {
        val manager = getSystemService(DOWNLOAD_SERVICE) as DownloadManager
        val apkUri = manager.getUriForDownloadedFile(downloadId)
        if (apkUri == null) {
            Toast.makeText(this, "Update download failed. Please try again.", Toast.LENGTH_LONG).show()
            return
        }
        val installMode = prefs.getString("rebel_update_install_mode", "fresh-install") ?: "fresh-install"
        if (installMode == "in-place") {
            if (Build.VERSION.SDK_INT >= 26 && !packageManager.canRequestPackageInstalls()) {
                prefs.edit().putLong("rebel_pending_update_install", downloadId).apply()
                AlertDialog.Builder(this)
                    .setTitle("ALLOW REBEL UPDATE INSTALL")
                    .setMessage("Android needs permission to open the downloaded update installer. Enable Allow from this source, then return to REBEL.")
                    .setPositiveButton("OPEN SETTINGS") { _, _ ->
                        try {
                            startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:$packageName")))
                        } catch (_: Exception) {
                            Toast.makeText(this, "Open Android Settings and allow installs from REBEL.", Toast.LENGTH_LONG).show()
                        }
                    }
                    .setNegativeButton("LATER", null)
                    .show()
                return
            }
            openApkInstaller(apkUri)
            return
        }
        AlertDialog.Builder(this)
            .setTitle("REBEL APK DOWNLOADED")
            .setMessage("This APK uses a different signing key. Back up anything important, uninstall the current REBEL app, then open Downloads and install the new APK.")
            .setPositiveButton("OPEN DOWNLOADS") { _, _ ->
                try { startActivity(Intent(DownloadManager.ACTION_VIEW_DOWNLOADS)) }
                catch (_: Exception) { Toast.makeText(this, "Open your Downloads app to install REBEL-OFFICIAL.", Toast.LENGTH_LONG).show() }
            }
            .setNegativeButton("LATER", null)
            .show()
    }

    private fun openApkInstaller(apkUri: Uri) {
        try {
            val installIntent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(apkUri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(installIntent)
        } catch (_: Exception) {
            Toast.makeText(this, "Open Downloads and tap the REBEL APK to install it.", Toast.LENGTH_LONG).show()
        }
    }

    private fun installPendingUpdateIfAllowed() {
        val pendingId = prefs.getLong("rebel_pending_update_install", -1L)
        if (pendingId == -1L) return
        if (Build.VERSION.SDK_INT >= 26 && !packageManager.canRequestPackageInstalls()) return
        prefs.edit().remove("rebel_pending_update_install").apply()
        val uri = (getSystemService(DOWNLOAD_SERVICE) as DownloadManager).getUriForDownloadedFile(pendingId)
        if (uri != null) openApkInstaller(uri)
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
        onMore = { showMore() },
        lastTitle = prefs.getString("last_title", null),
        theme = prefs.getString("rebel_theme", "rebel-red") ?: "rebel-red"
    )

    private fun showHome() {
        // The streaming home owns its full canvas; keep legacy bars off this screen.
        toolbarView?.visibility = View.GONE
        bottomBarView?.visibility = View.GONE
        progress.visibility = View.GONE
        webView.visibility = View.GONE
        if (homeView.parent == null) contentFrame.addView(homeView, FrameLayout.LayoutParams(-1, -1))
        homeView.visibility = View.VISIBLE
        favoriteButton.text = "☆"
        window.decorView.systemUiVisibility = immersiveFlags()
    }

    private fun showWebView() {
        homeView.visibility = View.GONE
        webView.visibility = View.VISIBLE
        toolbarView?.visibility = View.VISIBLE
        bottomBarView?.visibility = View.VISIBLE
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

    private fun showSearchDialog() {
        val field = android.widget.EditText(this).apply {
            hint = "Search REBEL pages, songs, games, quotes..."
            setSingleLine(true)
            setTextColor(Color.WHITE)
            setHintTextColor(Color.LTGRAY)
        }
        val wrap = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), dp(4), dp(16), 0)
            addView(field, LinearLayout.LayoutParams(-1, dp(44)))
        }
        AlertDialog.Builder(this)
            .setTitle("SEARCH THE REBEL UNIVERSE")
            .setView(wrap)
            .setPositiveButton("SEARCH") { _, _ ->
                val query = field.text.toString().trim()
                if (query.isNotEmpty()) {
                    val url = baseUrl + "search.html?q=" + Uri.encode(query)
                    try { loadUrl(url) } catch (_: Exception) {
                        Toast.makeText(this, "REBEL search is unavailable", Toast.LENGTH_SHORT).show()
                    }
                }
            }
            .setNegativeButton("CANCEL", null)
            .show()
    }

    private fun saveRecentPage(url: String, title: String) {
        val existing = prefs.getStringSet("recent_pages", emptySet())?.toMutableSet() ?: mutableSetOf()
        existing.remove(url)
        existing.add(url)
        if (existing.size > 30) {
            val oldest = existing.minByOrNull { prefs.getLong("recent_at:" + it, 0L) }
            if (oldest != null) existing.remove(oldest)
        }
        prefs.edit().putStringSet("recent_pages", existing)
            .putString("recent_title:" + url, title)
            .putLong("recent_at:" + url, System.currentTimeMillis())
            .apply()
    }

    private fun showRecentPages() {
        val items = prefs.getStringSet("recent_pages", emptySet())?.toList()
            ?.sortedByDescending { prefs.getLong("recent_at:" + it, 0L) } ?: emptyList()
        if (items.isEmpty()) {
            AlertDialog.Builder(this).setTitle("Recent activity").setMessage("Pages you visit will appear here.").setPositiveButton("OK", null).show()
            return
        }
        val recent = items.take(20)
        val labels = recent.map { url ->
            prefs.getString("recent_title:" + url, Uri.parse(url).lastPathSegment ?: "REBEL page") ?: "REBEL page"
        }
        AlertDialog.Builder(this).setTitle("RECENT ACTIVITY")
            .setItems(labels.toTypedArray()) { _, which -> loadUrl(recent[which]) }
            .setNegativeButton("CLOSE", null).show()
    }

    private fun openDownloads() {
        try {
            startActivity(Intent(DownloadManager.ACTION_VIEW_DOWNLOADS))
        } catch (_: Exception) {
            try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("content://downloads/all_downloads"))) }
            catch (_: Exception) { Toast.makeText(this, "Open your device Downloads app", Toast.LENGTH_SHORT).show() }
        }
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
        val options = arrayOf("Choose app theme", "My Favourites", "Recent activity", "Manage downloads", "Reload current page", "Clear cached website files", "Check for app updates", "About REBEL OFFICIAL")
        AlertDialog.Builder(this).setTitle("App Settings")
            .setItems(options) { _, which ->
                when (which) {
                    0 -> showThemeChooser()
                    1 -> showFavorites()
                    2 -> showRecentPages()
                    3 -> openDownloads()
                    4 -> if (webView.visibility == View.VISIBLE) webView.reload() else showHome()
                    5 -> {
                        webView.clearCache(true)
                        Toast.makeText(this, "Website cache cleared", Toast.LENGTH_SHORT).show()
                    }
                    6 -> checkForAppUpdate(true)
                    7 -> AlertDialog.Builder(this).setTitle("THE REBEL OFFICIAL")
                        .setMessage("Premium entertainment app\nVersion ${BuildConfig.VERSION_NAME}\nMovies • Music • Gaming • Creator Universe")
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
                if (::homeView.isInitialized) {
                    contentFrame.removeView(homeView)
                    homeView = buildHomeView()
                    if (webView.visibility != View.VISIBLE) showHome()
                }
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
        val palette = RebelThemePalette.from(theme)
        activePalette = palette
        RebelLauncherTheme.apply(this, theme)
        window.statusBarColor = palette.background
        window.navigationBarColor = palette.background
        window.decorView.systemUiVisibility = if (theme == "pure-light") View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR else immersiveFlags()
        root.setBackgroundColor(palette.background)
        toolbarView?.background = chromePanel(palette)
        bottomBarView?.background = chromePanel(palette)
        brandMarkView?.background = GradientDrawable().apply {
            setColor(palette.accent)
            cornerRadius = dp(13).toFloat()
            setStroke(dp(1), Color.argb(150, 255, 255, 255))
        }
        brandTitleView?.setTextColor(palette.foreground)
        brandSubtitleView?.setTextColor(palette.muted)
        toolbarButtons.forEach { button ->
            button.setTextColor(palette.foreground)
            button.background = GradientDrawable().apply {
                setColor(Color.argb(210, Color.red(palette.surface), Color.green(palette.surface), Color.blue(palette.surface)))
                cornerRadius = dp(12).toFloat()
                setStroke(dp(1), Color.argb(150, Color.red(palette.accentDeep), Color.green(palette.accentDeep), Color.blue(palette.accentDeep)))
            }
        }
        progress.progressTintList = android.content.res.ColorStateList.valueOf(palette.accent)
        favoriteButton.setTextColor(palette.foreground)
        updateBottomNavigationTheme()
        if (::homeView.isInitialized) {
            homeView.setBackgroundColor(palette.background)
            homeView.invalidate()
        }
        if (::webView.isInitialized) {
            val safeTheme = theme.replace(Regex("[^a-z-]"), "")
            val js = "try{localStorage.setItem('rebelThemeChoiceV1','$safeTheme');document.documentElement.setAttribute('data-rebel-theme','$safeTheme');if(window.RebelTheme)window.RebelTheme.apply('$safeTheme',localStorage.getItem('rebelGlassAccentV1')||'red');}catch(e){}"
            webView.evaluateJavascript(js, null)
        }
    }

    private fun updateBottomNavigationTheme() {
        val bar = bottomBarView ?: return
        for (index in 0 until bar.childCount) {
            val child = bar.getChildAt(index) as? LinearLayout ?: continue
            val selected = index == selectedNavIndex
            child.background = GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,
                if (selected) intArrayOf(activePalette.accentDeep, activePalette.accent) else intArrayOf(Color.TRANSPARENT, Color.TRANSPARENT)
            ).apply {
                cornerRadius = dp(14).toFloat()
                if (selected) setStroke(dp(1), Color.argb(145, 255, 255, 255))
            }
            val textColor = if (selected) Color.WHITE else activePalette.muted
            (child.getChildAt(0) as? TextView)?.setTextColor(textColor)
            (child.getChildAt(1) as? TextView)?.setTextColor(textColor)
        }
    }

    private fun showMore() {
        val options = arrayOf("REBEL LIVE · TV & CRICKET", "REBEL STREAM", "Trailers", "Anime", "REELS", "Gaming", "Arcade", "Music", "Realms", "Photography", "Quotes", "Creator Studio", "My Favourites", "Settings", "REBEL AI")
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
                    14 -> openPage("ai.html")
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

    private fun restoreOrientationAfterVideoFullscreen() {
        val previous = orientationBeforeVideoFullscreen ?: return
        orientationBeforeVideoFullscreen = null
        requestedOrientation = previous
    }

    private fun exitCustomView() {
        val view = customView ?: return
        (window.decorView as ViewGroup).removeView(view)
        customView = null
        customViewCallback?.onCustomViewHidden()
        customViewCallback = null
        root.visibility = View.VISIBLE
        restoreOrientationAfterVideoFullscreen()
        window.decorView.systemUiVisibility = immersiveFlags()
    }

    @Deprecated("Deprecated Android callback retained for broad device compatibility")
    override fun onBackPressed() {
        handleBack()
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == wakePermissionRequestCode) {
            val micIndex = permissions.indexOf(Manifest.permission.RECORD_AUDIO)
            if (micIndex >= 0 && grantResults.size > micIndex && grantResults[micIndex] == PackageManager.PERMISSION_GRANTED) startRebelWakeService()
            else Toast.makeText(this, "Microphone permission is required for Hey REBEL.", Toast.LENGTH_LONG).show()
            return
        }
        if (requestCode != webPermissionRequestCode) return
        val request = pendingWebPermission
        pendingWebPermission = null
        if (request == null) return
        val allGranted = grantResults.isNotEmpty() && grantResults.all { it == PackageManager.PERMISSION_GRANTED }
        if (allGranted) request.grant(request.resources) else request.deny()
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == aiVoiceRequestCode) { if (resultCode == Activity.RESULT_OK) { val spoken = data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull().orEmpty(); if (spoken.isNotBlank()) webView.evaluateJavascript("window.REBEL_AI&&window.REBEL_AI.onNativeSpeech(${JSONObject.quote(spoken)});", null) }; return }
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

    override fun onResume() {
        super.onResume()
        installPendingUpdateIfAllowed()
        checkForAppUpdate()
        if (intent?.getBooleanExtra("rebel_open_ai", false) == true) { intent?.removeExtra("rebel_open_ai"); openPage("ai.html") }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        if (::webView.isInitialized) webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    private fun startRebelWakeService() {
        val missingPermissions = mutableListOf<String>()
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) missingPermissions.add(Manifest.permission.RECORD_AUDIO)
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) missingPermissions.add(Manifest.permission.POST_NOTIFICATIONS)
        if (missingPermissions.isNotEmpty()) { requestPermissions(missingPermissions.toTypedArray(), wakePermissionRequestCode); return }
        val serviceIntent = Intent(this, RebelWakeService::class.java).setAction(RebelWakeService.ACTION_START)
        try { if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) startForegroundService(serviceIntent) else startService(serviceIntent); prefs.edit().putBoolean("rebel_wake_enabled", true).apply(); Toast.makeText(this, "Hey REBEL listening enabled", Toast.LENGTH_SHORT).show() }
        catch (e: Exception) { Toast.makeText(this, "Could not start listening: ${e.message ?: "Android restriction"}", Toast.LENGTH_LONG).show() }
    }
    private fun stopRebelWakeService() { stopService(Intent(this, RebelWakeService::class.java)); prefs.edit().putBoolean("rebel_wake_enabled", false).apply(); Toast.makeText(this, "Hey REBEL listening paused", Toast.LENGTH_SHORT).show() }
    override fun onDestroy() {
        if (wakeReceiverRegistered) { try { unregisterReceiver(wakeReceiver) } catch (_: Exception) {}; wakeReceiverRegistered = false }
        if (updateReceiverRegistered) {
            try { unregisterReceiver(updateReceiver) } catch (_: Exception) {}
            updateReceiverRegistered = false
        }
        uploadCallback?.onReceiveValue(null)
        rebelAiTts?.stop(); rebelAiTts?.shutdown(); rebelAiTts = null
        pendingWebPermission?.deny()
        pendingWebPermission = null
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

    private fun chromePanel(palette: RebelThemePalette) = GradientDrawable(
        GradientDrawable.Orientation.TL_BR,
        intArrayOf(
            Color.argb(242, Color.red(palette.surface), Color.green(palette.surface), Color.blue(palette.surface)),
            Color.argb(235, Color.red(palette.background), Color.green(palette.background), Color.blue(palette.background))
        )
    ).apply {
        cornerRadius = dp(18).toFloat()
        setStroke(dp(1), Color.argb(135, Color.red(palette.accent), Color.green(palette.accent), Color.blue(palette.accent)))
    }

    private fun smallButton(label: String): Button = Button(this).apply {
        text = label
        textSize = 19f
        isAllCaps = false
        setTextColor(Color.WHITE)
        background = GradientDrawable(GradientDrawable.Orientation.TL_BR,
            intArrayOf(activePalette.surface, activePalette.background)
        ).apply {
            cornerRadius = dp(13).toFloat()
            setStroke(dp(1), Color.argb(150, Color.red(activePalette.accent), Color.green(activePalette.accent), Color.blue(activePalette.accent)))
        }
        minWidth = dp(34)
        minHeight = dp(34)
        setPadding(0, 0, 0, 0)
        stateListAnimator = null
        toolbarButtons.add(this)
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()
}
