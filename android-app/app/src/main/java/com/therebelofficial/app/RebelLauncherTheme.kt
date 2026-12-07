package com.therebelofficial.app

import android.content.ComponentName
import android.content.Context
import android.content.pm.PackageManager

/**
 * Switches the launcher entry points without changing the installed package identity.
 * Android launchers may take a moment to refresh their cached icon after this update.
 */
object RebelLauncherTheme {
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
        setActiveAlias(context, phoneAliases, "Launcher$suffix")
        setActiveAlias(context, tvAliases, "TvLauncher$suffix")
    }

    private fun setActiveAlias(context: Context, aliases: List<String>, active: String) {
        val manager = context.packageManager
        fun setState(alias: String, state: Int) {
            manager.setComponentEnabledSetting(
                ComponentName(context, "${context.packageName}.$alias"),
                state,
                PackageManager.DONT_KILL_APP
            )
        }
        // Enable the replacement first so the launcher never briefly has zero app entries.
        setState(active, PackageManager.COMPONENT_ENABLED_STATE_ENABLED)
        aliases.filter { it != active }.forEach { alias ->
            setState(alias, PackageManager.COMPONENT_ENABLED_STATE_DISABLED)
        }
    }
}
