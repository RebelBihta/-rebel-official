package com.therebelofficial.app

import android.graphics.Color

data class RebelThemePalette(
    val background: Int, val surface: Int, val accent: Int, val accentDeep: Int,
    val foreground: Int, val muted: Int, val heroStart: Int, val heroMiddle: Int,
    val hudAccent: Int = 0xff54dfff.toInt()
) {
    companion object {
        fun from(id: String): RebelThemePalette = when (id) {\n            "iron-hud" -> RebelThemePalette(Color.rgb(5, 9, 16), Color.rgb(14, 24, 37), Color.rgb(226, 55, 49), Color.rgb(103, 24, 35), Color.WHITE, 0xff9fb3c8.toInt(), 0xff40101b.toInt(), 0xff102b40.toInt(), 0xff54dfff.toInt())
            "royal-gold" -> RebelThemePalette(Color.rgb(15,13,10),Color.rgb(35,29,19),Color.rgb(219,177,82),Color.rgb(111,76,25),Color.WHITE,0xffc6bda9.toInt(),0xff61471d.toInt(),0xff2d2417.toInt())
            "cyber-neon" -> RebelThemePalette(Color.rgb(9,8,23),Color.rgb(27,20,48),Color.rgb(163,96,255),Color.rgb(77,38,139),Color.WHITE,0xffb9afd0.toInt(),0xff3b1768.toInt(),0xff21143c.toInt())
            "midnight" -> RebelThemePalette(Color.rgb(13,17,23),Color.rgb(29,36,46),Color.rgb(161,184,210),Color.rgb(65,82,105),Color.WHITE,0xffaab5c3.toInt(),0xff34465d.toInt(),0xff1c2938.toInt())
            "pure-light" -> RebelThemePalette(Color.rgb(245,246,249),Color.rgb(255,255,255),Color.rgb(213,31,53),Color.rgb(139,17,36),Color.rgb(25,27,32),0xff656b75.toInt(),0xfff3cbd0.toInt(),0xffe6eaf0.toInt())
            "emerald" -> RebelThemePalette(Color.rgb(7,18,15),Color.rgb(17,39,31),Color.rgb(24,190,126),Color.rgb(8,104,68),Color.WHITE,0xffa8c7ba.toInt(),0xff14533b.toInt(),0xff102c24.toInt())
            "liquid-glass" -> RebelThemePalette(Color.rgb(8,11,18),Color.rgb(24,33,48),Color.rgb(169,216,255),Color.rgb(57,102,145),Color.WHITE,0xffb4c5d9.toInt(),0xff294c70.toInt(),0xff152538.toInt())
            else -> RebelThemePalette(Color.rgb(9,9,11),Color.rgb(29,20,23),Color.rgb(225,29,42),Color.rgb(126,14,27),Color.WHITE,0xffa6a9b2.toInt(),0xff60101c.toInt(),0xff291019.toInt())
        }
    }
}
