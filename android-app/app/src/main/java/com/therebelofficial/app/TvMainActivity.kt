package com.therebelofficial.app

import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.webkit.*
import android.widget.*

class TvMainActivity : Activity() {
    private val base = "https://rebelbihta.github.io/-rebel-official/"
    private val prefs by lazy { getSharedPreferences("rebel_app_v2", MODE_PRIVATE) }
    private var themeId = "rebel-red"
    private var palette = RebelThemePalette.from(themeId)
    private val dark get() = palette.background
    private val red get() = palette.accent
    private lateinit var root: FrameLayout
    private lateinit var home: FrameLayout
    private lateinit var web: WebView
    private var inWeb = false
    private var fullView: View? = null
    private var fullCallback: WebChromeClient.CustomViewCallback? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        themeId = prefs.getString("rebel_theme", "rebel-red") ?: "rebel-red"
        palette = RebelThemePalette.from(themeId)
        RebelLauncherTheme.apply(this, themeId)
        requestedOrientation = android.content.pm.ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE
        window.statusBarColor = dark
        window.navigationBarColor = dark
        window.decorView.systemUiVisibility = 5894 or 1024 or 512
        root = FrameLayout(this)
        home = dashboard()
        web = WebView(this)
        configureWeb()
        root.addView(home, FrameLayout.LayoutParams(-1,-1))
        root.addView(web, FrameLayout.LayoutParams(-1,-1))
        web.visibility = View.GONE
        setContentView(root)
        if (savedInstanceState != null && web.restoreState(savedInstanceState) != null && !web.url.isNullOrBlank()) showWeb()
        else home.post { firstFocusable(home)?.requestFocus() }
    }

    private fun dashboard(): FrameLayout {
        val container = FrameLayout(this)
        container.addView(RebelAmbientView(this, palette), FrameLayout.LayoutParams(-1, -1))
        val scroll = ScrollView(this).apply { isFillViewport=true; setBackgroundColor(Color.TRANSPARENT); overScrollMode=View.OVER_SCROLL_NEVER; clipToPadding=false }
        val page = LinearLayout(this).apply { orientation=LinearLayout.VERTICAL; setBackgroundColor(Color.TRANSPARENT); setPadding(dp(34),dp(24),dp(34),dp(42)) }
        scroll.addView(page)
        container.addView(scroll, FrameLayout.LayoutParams(-1, -1))
        val header = LinearLayout(this).apply { gravity=Gravity.CENTER_VERTICAL; orientation=LinearLayout.HORIZONTAL }
        header.addView(TextView(this).apply {
            text="R"; textSize=30f; gravity=Gravity.CENTER; setTextColor(Color.WHITE)
            typeface=Typeface.create("sans-serif-black",Typeface.BOLD); background=shape(red)
        }, LinearLayout.LayoutParams(dp(58),dp(58)))
        val title = LinearLayout(this).apply {
            orientation=LinearLayout.VERTICAL; setPadding(dp(18),0,0,0)
            addView(label("THE REBEL OFFICIAL",23,Color.WHITE,true))
            addView(label("N E X U S   /   YOUR WORLD. YOUR RULES.",10,0xffa6a9b3.toInt(),true))
        }
        header.addView(title,LinearLayout.LayoutParams(0,-2,1f))
        header.addView(tvButton("⌕  SEARCH", { search() }),LinearLayout.LayoutParams(dp(150),dp(58)))
        header.addView(gap(10))
        header.addView(tvButton("🌐  BROWSER", { browser() }),LinearLayout.LayoutParams(dp(170),dp(58)))
        page.addView(header); page.addView(gap(26))
        val hero = LinearLayout(this).apply {
            orientation=LinearLayout.HORIZONTAL; gravity=Gravity.CENTER_VERTICAL; setPadding(dp(28),dp(24),dp(28),dp(24))
            background=GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT,intArrayOf(palette.heroStart,palette.heroMiddle,palette.surface)).apply { cornerRadius=dp(22).toFloat(); setStroke(dp(1),Color.argb(130,Color.red(palette.accent),Color.green(palette.accent),Color.blue(palette.accent))) }
        }
        val copy=LinearLayout(this).apply { orientation=LinearLayout.VERTICAL
            addView(label("NEXUS ONLINE   •   ENTERTAINMENT MULTIVERSE",11,palette.accent,true))
            addView(gap(9)); addView(label("ENTER THE REBEL UNIVERSE.",30,Color.WHITE,true))
            addView(gap(7)); addView(label("Cinema  •  Music  •  Gaming  •  Anime  •  Creator experiences",14,palette.muted,false))
        }
        hero.addView(copy,LinearLayout.LayoutParams(0,-2,1f))
        hero.addView(tvButton("EXPLORE NOW   ›") { open("explore.html") },LinearLayout.LayoutParams(dp(210),dp(62)))
        page.addView(hero,LinearLayout.LayoutParams(-1,dp(170))); page.addView(gap(26))
        posterRail(page)
        liveTileRail(page)
        rail(page,"WATCH & EXPLORE","Entertainment on the big screen",listOf(
            Card("▶","TRAILERS","Movie previews","trailers.html"),Card("◉","REBEL LIVE","Live destination","live.html"),
            Card("▤","GOLDMINES","Film collection","goldmines.html"),Card("▧","REELS ZONE","Short videos","reels.html"),
            Card("♡","MY LIST","Saved favourites","my-list.html")))
        rail(page,"MORE FROM REBEL","Discover more experiences",listOf(
            Card("⌘","REALMS","Gaming worlds","realms.html"),Card("▣","COMMUNITY","Connect with REBEL","community.html"),
            Card("❝","QUOTES","Words & attitude","quotes.html"),Card("▦","PHOTOGRAPHY","Visual stories","photography.html"),
            Card("⚙","ABOUT","Project details","about.html")))
        page.addView(label("REMOTE:  ▲ ▼ ◀ ▶ NAVIGATE    •    OK SELECT    •    BACK RETURN    •    MENU SHORTCUTS",11,0xff888d98.toInt(),true))
        return container
    }

    private data class TvPoster(val title:String,val image:String,val url:String,val trailerQuery:String="",val category:String="FEATURED")

    private fun posterRail(page:LinearLayout) {
        page.addView(label("NEXUS PICKS  •  LIVE POSTERS",20,Color.WHITE,true))
        page.addView(gap(5))
        page.addView(label("Catalogue updates arrive from REBEL without an app update",11,palette.muted,false))
        page.addView(gap(12))
        val fallback = listOf(
            TvPoster("Dune: Part Two","https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg","trailers.html","Dune Part Two official trailer Warner Bros","SCI-FI"),
            TvPoster("Deadpool & Wolverine","https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg","trailers.html","Deadpool and Wolverine official trailer Marvel","ACTION"),
            TvPoster("Solo Leveling","https://image.tmdb.org/t/p/w500/geCRueV3ElhRTr0xtjuEWJt6dJ1.jpg","anime.html","Solo Leveling official anime trailer Aniplex","ANIME"),
            TvPoster("Demon Slayer","https://image.tmdb.org/t/p/w500/xUfRZu2mi8jH6SzQEJGP6awsKxL.jpg","trailers.html","Demon Slayer official trailer Aniplex","ANIME"),
            TvPoster("Avatar: The Way of Water","https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg","movies.html","Avatar The Way of Water official trailer 20th Century Studios","SCI-FI")
        )
        val host=FrameLayout(this)
        host.addView(buildPosterScroll(fallback))
        page.addView(host,LinearLayout.LayoutParams(-1,dp(190)))
        RebelFeaturedCatalogue.load(this,fallback.map {
            RebelFeaturedCatalogue.Entry(it.title,it.category,"",it.category,it.image,it.url,it.trailerQuery)
        }) { entries ->
            val refreshed=entries.map { TvPoster(it.title,it.posterUrl,it.destination,it.trailerQuery,it.category) }
            host.post {
                if(!isFinishing && !isDestroyed) {
                    host.removeAllViews()
                    host.addView(buildPosterScroll(refreshed))
                }
            }
        }
        page.addView(gap(28))
    }

    private fun buildPosterScroll(posters:List<TvPoster>):HorizontalScrollView {
        val row=LinearLayout(this).apply { orientation=LinearLayout.HORIZONTAL }
        posters.forEach { item ->
            val card=LinearLayout(this).apply {
                orientation=LinearLayout.VERTICAL
                setPadding(dp(8),dp(8),dp(8),dp(10))
                background=focusBg(false)
                isFocusable=true
                isFocusableInTouchMode=true
                elevation=dp(4).toFloat()
                cameraDistance=dp(1100).toFloat()
                val artwork=ImageView(this@TvMainActivity).apply {
                    scaleType=ImageView.ScaleType.CENTER_CROP
                    layoutParams=LinearLayout.LayoutParams(-1,dp(132))
                    background=GradientDrawable(GradientDrawable.Orientation.TL_BR,intArrayOf(palette.accentDeep,palette.surface))
                    contentDescription=item.title + " poster"
                    RebelPosterLoader.load(item.image,this)
                }
                addView(artwork)
                addView(gap(8))
                addView(label(item.title,11,Color.WHITE,true))
                setOnFocusChangeListener { v,focused ->
                    v.background=focusBg(focused)
                    v.scaleX=if(focused)1.07f else 1f
                    v.scaleY=if(focused)1.07f else 1f
                    v.elevation=if(focused)dp(20).toFloat() else dp(4).toFloat()
                    v.rotationY=if(focused)-1.5f else 0f
                }
                setOnClickListener {
                    if(item.url=="trailers.html" && item.trailerQuery.isNotBlank()) open("trailers.html?q="+Uri.encode(item.trailerQuery))
                    else open(item.url)
                }
            }
            row.addView(card,LinearLayout.LayoutParams(dp(174),dp(190)).apply { rightMargin=dp(14) })
        }
        return HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled=false
            clipToPadding=false
            overScrollMode=View.OVER_SCROLL_NEVER
            addView(row)
        }
    }

    private fun liveTileRail(page: LinearLayout) {
        page.addView(label("EXPLORE THE NEXUS",19,Color.WHITE,true))
        page.addView(gap(4))
        page.addView(label("Categories can be refreshed remotely without an APK update",12,palette.muted,false))
        page.addView(gap(12))
        val fallback = listOf(
            RebelLiveTiles.Entry("CINEMA","Movies and collections","movies.html","🎬",""),
            RebelLiveTiles.Entry("ANIME","Anime worlds and stories","anime.html","✦",""),
            RebelLiveTiles.Entry("GAMING","Games and worlds","gaming.html","🎮",""),
            RebelLiveTiles.Entry("ARCADE","Quick games and instant play","arcade.html","▦",""),
            RebelLiveTiles.Entry("MUSIC","Listen and discover","music.html","♫","")
        )
        val host = FrameLayout(this)
        host.addView(buildLiveTileScroll(fallback))
        page.addView(host,LinearLayout.LayoutParams(-1,dp(150)))
        RebelLiveTiles.load(this,fallback) { entries ->
            host.post {
                if(!isFinishing && !isDestroyed) {
                    host.removeAllViews()
                    host.addView(buildLiveTileScroll(entries))
                }
            }
        }
        page.addView(gap(25))
    }

    private fun buildLiveTileScroll(entries: List<RebelLiveTiles.Entry>): HorizontalScrollView {
        val row = LinearLayout(this).apply { orientation=LinearLayout.HORIZONTAL }
        entries.forEach { item ->
            val tile = LinearLayout(this).apply {
                orientation=LinearLayout.VERTICAL
                gravity=Gravity.CENTER_VERTICAL
                setPadding(dp(18),dp(14),dp(14),dp(12))
                background=focusBg(false)
                isFocusable=true
                isFocusableInTouchMode=true
                contentDescription=item.title+". "+item.subtitle
                addView(label(item.icon,27,palette.accent,true))
                addView(gap(7))
                addView(label(item.title,15,Color.WHITE,true))
                addView(gap(4))
                addView(label(item.subtitle,11,palette.muted,false))
                setOnFocusChangeListener { v,f ->
                    v.background=focusBg(f); v.scaleX=if(f)1.07f else 1f; v.scaleY=if(f)1.07f else 1f
                    v.elevation=if(f)dp(18).toFloat() else dp(3).toFloat()
                }
                setOnClickListener { open(item.destination) }
            }
            row.addView(tile,LinearLayout.LayoutParams(dp(205),dp(126)).apply { rightMargin=dp(14) })
        }
        return HorizontalScrollView(this).apply {
            isHorizontalScrollBarEnabled=false
            overScrollMode=View.OVER_SCROLL_NEVER
            addView(row)
        }
    }

    private data class Card(val icon:String,val title:String,val sub:String,val url:String)
    private fun rail(page:LinearLayout,title:String,sub:String,cards:List<Card>) {
        page.addView(label(title,18,Color.WHITE,true)); page.addView(gap(4)); page.addView(label(sub,12,0xff9297a3.toInt(),false)); page.addView(gap(12))
        val row=LinearLayout(this).apply { orientation=LinearLayout.HORIZONTAL }
        cards.forEach { c ->
            val tile=LinearLayout(this).apply {
                orientation=LinearLayout.VERTICAL; gravity=Gravity.CENTER_VERTICAL; setPadding(dp(18),dp(14),dp(14),dp(12))
                background=focusBg(false); isFocusable=true; isFocusableInTouchMode=true
                contentDescription=c.title+". "+c.sub
                addView(label(c.icon,27,palette.accent,true)); addView(gap(8))
                addView(label(c.title,15,Color.WHITE,true)); addView(gap(4)); addView(label(c.sub,11,palette.muted,false))
                setOnFocusChangeListener { v,f -> v.background=focusBg(f); v.scaleX=if(f)1.07f else 1f; v.scaleY=if(f)1.07f else 1f; v.elevation=if(f)dp(18).toFloat() else dp(3).toFloat(); v.rotationY=if(f)-1.5f else 0f }
                setOnClickListener { open(c.url) }
            }
            row.addView(tile,LinearLayout.LayoutParams(dp(205),dp(126)).apply { rightMargin=dp(14) })
        }
        page.addView(HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled=false; overScrollMode=View.OVER_SCROLL_NEVER; addView(row) })
        page.addView(gap(25))
    }

    private fun configureWeb() {
        web.setBackgroundColor(dark); web.isFocusable=true; web.settings.javaScriptEnabled=true
        web.settings.domStorageEnabled=true; web.settings.databaseEnabled=true
        web.settings.mediaPlaybackRequiresUserGesture=true; web.settings.cacheMode=WebSettings.LOAD_DEFAULT
        web.settings.allowFileAccess=false; web.settings.allowContentAccess=true
        web.webChromeClient=object:WebChromeClient() {
            override fun onShowCustomView(view:View?,callback:CustomViewCallback?) {
                if(view==null)return
                if(fullView!=null){onHideCustomView();return}
                fullView=view; fullCallback=callback; root.addView(view,FrameLayout.LayoutParams(-1,-1)); web.visibility=View.GONE
            }
            override fun onHideCustomView() {
                val v=fullView?:return; root.removeView(v); fullView=null; fullCallback?.onCustomViewHidden(); fullCallback=null; web.visibility=View.VISIBLE
            }
        }
        web.webViewClient=object:WebViewClient() {
            override fun shouldOverrideUrlLoading(view:WebView?,request:WebResourceRequest?):Boolean {
                val uri=request?.url?:return false
                if(!request.isForMainFrame)return false
                // Keep HTTPS custom links and redirect chains inside the REBEL TV app.
                when(uri.scheme?.lowercase()) {
                    "https" -> return false
                    "http" -> { Toast.makeText(this@TvMainActivity,"Blocked insecure HTTP page. Use HTTPS.",Toast.LENGTH_LONG).show(); return true }
                    "tel","mailto","sms","geo" -> { try{startActivity(Intent(Intent.ACTION_VIEW,uri))}catch(_:Exception){Toast.makeText(this@TvMainActivity,"No compatible app found",Toast.LENGTH_SHORT).show()}; return true }
                    else -> return true
                }
            }
            override fun onPageFinished(view:WebView?,url:String?) {
                inWeb=true
                val safeTheme=themeId.replace(Regex("[^a-z-]"),"")
                web.evaluateJavascript("try{localStorage.setItem('rebelThemeChoiceV1','$safeTheme');document.documentElement.setAttribute('data-rebel-theme','$safeTheme');if(window.RebelTheme)window.RebelTheme.apply('$safeTheme',localStorage.getItem('rebelGlassAccentV1')||'red');}catch(e){}",null)
                web.requestFocus()
            }
        }
    }

    private fun open(path:String) { inWeb=true; home.visibility=View.GONE; web.visibility=View.VISIBLE; web.loadUrl(if(path.startsWith("http"))path else base+path) }
    private fun showHome() { inWeb=false; web.visibility=View.GONE; home.visibility=View.VISIBLE; home.post { firstFocusable(home)?.requestFocus() } }
    private fun showWeb() { inWeb=true; home.visibility=View.GONE; web.visibility=View.VISIBLE }
    private fun firstFocusable(v:View):View? { if(v.isFocusable && v.visibility==View.VISIBLE)return v; if(v is ViewGroup)for(i in 0 until v.childCount){val f=firstFocusable(v.getChildAt(i));if(f!=null)return f};return null }

    private fun search() {
        val input=EditText(this).apply { hint="Search REBEL"; textSize=18f; setSingleLine(true); imeOptions=android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH }
        AlertDialog.Builder(this).setTitle("SEARCH THE REBEL OFFICIAL").setView(input)
            .setNegativeButton("CANCEL",null).setPositiveButton("SEARCH"){_,_->val q=input.text.toString().trim();if(q.isNotEmpty())open("search.html?q="+Uri.encode(q))}.show()
    }
    private fun browser() {
        val input=EditText(this).apply {
            hint="Enter website address (example.com)"; textSize=18f; setSingleLine(true)
            imeOptions=android.view.inputmethod.EditorInfo.IME_ACTION_GO
            setText(if(inWeb && web.url?.startsWith("https://")==true) web.url else "")
            selectAll()
        }
        val dialog=AlertDialog.Builder(this).setTitle("REBEL TV BROWSER")
            .setMessage("Open a website securely inside REBEL. Use the remote to enter a URL.")
            .setView(input)
            .setNegativeButton("CANCEL",null)
            .setNeutralButton("RELOAD"){_,_->if(inWeb)web.reload()}
            .setPositiveButton("OPEN"){_,_->
                val raw=input.text.toString().trim()
                if(raw.isNotEmpty()) {
                    val address=if(raw.contains("://"))raw else "https://"+raw
                    val uri=try{Uri.parse(address)}catch(_:Exception){null}
                    if(uri!=null && uri.scheme=="https" && !uri.host.isNullOrBlank()) open(address)
                    else Toast.makeText(this,"Please enter a valid HTTPS website address",Toast.LENGTH_LONG).show()
                }
            }.create()
        dialog.setOnShowListener { input.requestFocus() }
        dialog.show()
    }
    private fun menu() {
        AlertDialog.Builder(this).setTitle("REBEL TV MENU").setItems(arrayOf("Home","Browser / Open URL","Search","Movies","Music","Gaming","Arcade","Anime","Theme Studio","Exit")){_,i->
            when(i){0->showHome();1->browser();2->search();3->open("movies.html");4->open("music.html");5->open("gaming.html");6->open("arcade.html");7->open("anime.html");8->showThemeChooser();9->finish()}
        }.show()
    }
    private fun showThemeChooser() {
        val ids = arrayOf("rebel-red","royal-gold","cyber-neon","midnight","pure-light","emerald","liquid-glass")
        val names = arrayOf("REBEL RED","ROYAL GOLD","CYBER NEON","MIDNIGHT","PURE LIGHT","EMERALD","LIQUID GLASS")
        val checked = ids.indexOf(themeId).coerceAtLeast(0)
        AlertDialog.Builder(this).setTitle("REBEL TV THEME STUDIO")
            .setSingleChoiceItems(names, checked) { dialog, which ->
                themeId = ids[which]
                prefs.edit().putString("rebel_theme", themeId).apply()
                palette = RebelThemePalette.from(themeId)
                RebelLauncherTheme.apply(this, themeId)
                root.removeView(home)
                home = dashboard()
                root.addView(home, 0, FrameLayout.LayoutParams(-1,-1))
                window.statusBarColor = palette.background
                window.navigationBarColor = palette.background
                if (inWeb) {
                    val safeTheme = themeId.replace(Regex("[^a-z-]"), "")
                    web.evaluateJavascript("try{localStorage.setItem('rebelThemeChoiceV1','$safeTheme');document.documentElement.setAttribute('data-rebel-theme','$safeTheme');if(window.RebelTheme)window.RebelTheme.apply('$safeTheme',localStorage.getItem('rebelGlassAccentV1')||'red');}catch(e){}", null)
                }
                dialog.dismiss()
                home.post { firstFocusable(home)?.requestFocus() }
            }.setNegativeButton("CLOSE", null).show()
    }

    private fun mediaToggle() {
        if(inWeb)web.evaluateJavascript("(function(){var m=document.querySelector('video,audio');if(!m)return false;if(m.paused){m.play();return true;}m.pause();return true;})()"){if(it=="false")Toast.makeText(this,"No active media player",Toast.LENGTH_SHORT).show()}
    }
    override fun onKeyDown(keyCode:Int,event:KeyEvent?):Boolean {
        when(keyCode) {
            KeyEvent.KEYCODE_MENU->{menu();return true}
            KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE,KeyEvent.KEYCODE_MEDIA_PLAY,KeyEvent.KEYCODE_MEDIA_PAUSE->{mediaToggle();return true}
            KeyEvent.KEYCODE_ESCAPE->{back();return true}
        }
        return super.onKeyDown(keyCode,event)
    }
    @Deprecated("Back key compatibility")
    override fun onBackPressed(){back()}
    private fun back() {
        if(fullView!=null){val v=fullView!!;root.removeView(v);fullView=null;fullCallback?.onCustomViewHidden();fullCallback=null;web.visibility=View.VISIBLE}
        else if(inWeb && web.canGoBack())web.goBack()
        else if(inWeb)showHome()
        else super.onBackPressed()
    }
    private fun tvButton(text:String,action:()->Unit)=Button(this).apply {
        this.text=text; textSize=13f; isAllCaps=false; typeface=Typeface.DEFAULT_BOLD; setTextColor(Color.WHITE)
        minHeight=dp(58); background=focusBg(false); isFocusable=true
        setOnFocusChangeListener{v,f->v.background=focusBg(f);v.scaleX=if(f)1.04f else 1f;v.scaleY=if(f)1.04f else 1f}
        setOnClickListener{action()}
    }
    private fun focusBg(f:Boolean)=GradientDrawable(GradientDrawable.Orientation.LEFT_RIGHT, if(f) intArrayOf(palette.accentDeep,palette.accent) else intArrayOf(palette.surface,dark)).apply { cornerRadius=dp(15).toFloat(); setStroke(if(f) dp(2) else dp(1), if(f) Color.argb(235,255,255,255) else Color.argb(95,Color.red(palette.accent),Color.green(palette.accent),Color.blue(palette.accent))) }
    private fun shape(c:Int)=GradientDrawable().apply{setColor(c);cornerRadius=dp(18).toFloat()}
    private fun label(s:String,size:Int,color:Int,bold:Boolean)=TextView(this).apply{text=s;textSize=size.toFloat();setTextColor(color);typeface=if(bold)Typeface.DEFAULT_BOLD else Typeface.DEFAULT}
    private fun gap(h:Int)=View(this).apply{layoutParams=LinearLayout.LayoutParams(1,dp(h))}
    private fun dp(n:Int)=(n*resources.displayMetrics.density+.5f).toInt()
    override fun onSaveInstanceState(outState:Bundle){web.saveState(outState);super.onSaveInstanceState(outState)}
    override fun onDestroy(){web.stopLoading();web.destroy();super.onDestroy()}
}
