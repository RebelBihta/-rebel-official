package com.therebelofficial.app

import android.content.ComponentName
import android.content.Context
import android.content.pm.PackageManager
import android.util.Log

/**
 * Applies the selected theme to Android launcher entries.
 *
 * Launcher icon refresh is best-effort: OEM launchers and package managers can
 * reject or delay alias changes. A launcher refresh failure must never crash
 * the actual app or prevent the dashboard/WebView from opening.
 */
object RebelLauncherTheme {
    private const val TAG = "RebelLauncherTheme"
    private val phoneAliases = listOf(
        "LauncherRebelRed", "LauncherRoyalGold", "LauncherCyberNeon",
        "LauncherMidnight", "LauncherPureLight", "LauncherEmerald", "LauncherLiquidGlass"
    )
    private val tvAliases = listOf(
        "TvLauncherRebelRed", "TvLauncherRoyalGold", "TvLauncherCyberNeon",
        "TvLauncherMidnight", "TvLauncherPureLight", "TvLauncherEmerald", "TvLauncherLiquidGlass"
    )

    fun apply(context: Context, theme: String) {
        val suffix = when (theme) {
            "royal-gold" -> "RoyalGold"
            "cyber-neon" -> "CyberNeon"
            "midnight" -> "Midnight"
            "pure-light" -> "PureLight"
            "emerald" -> "Emerald"
            "liquid-glass" -> "LiquidGlass"
            else -> "RebelRed"
        }
        // Each platform group is isolated: failure to refresh TV aliases must
        // not prevent the phone UI from starting (or vice versa).
        runCatching { setActiveAlias(context, phoneAliases, "Launcher$suffix") }
            .onFailure { Log.w(TAG, "Phone launcher icon refresh skipped", it) }
        runCatching { setActiveAlias(context, tvAliases, "TvLauncher$suffix") }
            .onFailure { Log.w(TAG, "TV launcher banner refresh skipped", it) }
    }

    private fun setActiveAlias(context: Context, aliases: List<String>, active: String) {
        val manager = context.packageManager
        fun setState(alias: String, state: Int) {
            val component = ComponentName(context.packageName, "${context.packageName}.$alias")
            manager.setComponentEnabledSetting(component, state, PackageManager.DONT_KILL_APP)
        }

        require(active in aliases) { "Unknown launcher alias: $active" }

        // Enable the replacement first so the launcher never briefly has zero app entries.
        setState(active, PackageManager.COMPONENT_ENABLED_STATE_ENABLED)
        aliases.filter { it != active }.forEach { alias ->
            // A single OEM/package-manager rejection should not abort remaining
            // aliases or propagate into Activity.onCreate().
            runCatching { setState(alias, PackageManager.COMPONENT_ENABLED_STATE_DISABLED) }
                .onFailure { Log.w(TAG, "Could not disable launcher alias $alias", it) }
        }
    }
}
