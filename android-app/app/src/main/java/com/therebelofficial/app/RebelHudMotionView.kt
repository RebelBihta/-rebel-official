package com.therebelofficial.app

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.os.SystemClock
import android.view.View
import kotlin.math.min
import kotlin.math.sin

/** Lightweight vector HUD animation. No bitmaps, network or per-frame allocations. */
class RebelHudMotionView(
    context: Context,
    private val accent: Int,
    private val secondary: Int,
    private val coreMode: Boolean = false
) : View(context) {
    private val density = resources.displayMetrics.density
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val bounds = RectF()

    init {
        setLayerType(View.LAYER_TYPE_HARDWARE, null)
        alpha = if (coreMode) 0.96f else 0.42f
        isClickable = false
        isFocusable = false
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        if (w <= 0f || h <= 0f) return
        val t = (SystemClock.uptimeMillis() % 9000L) / 9000f
        val cx = if (coreMode) w * 0.78f else w * 0.91f
        val cy = if (coreMode) h * 0.46f else h * 0.12f
        val base = if (coreMode) min(w, h) * 0.34f else min(w, h) * 0.42f
        val unit = density

        paint.style = Paint.Style.STROKE
        paint.strokeWidth = 0.65f * unit
        paint.color = Color.argb(if (coreMode) 24 else 13, Color.red(secondary), Color.green(secondary), Color.blue(secondary))
        val step = 34f * unit
        var x = 0f
        while (x < w) { canvas.drawLine(x, 0f, x, h, paint); x += step }
        var y = 0f
        while (y < h) { canvas.drawLine(0f, y, w, y, paint); y += step }

        val ringCount = if (coreMode) 4 else 3
        for (i in 0 until ringCount) {
            val r = base * (0.40f + i * 0.19f)
            paint.color = if (i % 2 == 0) Color.argb(if (coreMode) 115 else 25, Color.red(accent), Color.green(accent), Color.blue(accent))
                else Color.argb(if (coreMode) 95 else 20, Color.red(secondary), Color.green(secondary), Color.blue(secondary))
            paint.strokeWidth = (if (coreMode) 1.25f else 0.8f) * unit
            bounds.set(cx - r, cy - r, cx + r, cy + r)
            canvas.drawArc(bounds, t * 360f * (if (i % 2 == 0) 1f else -0.65f) + i * 38f, if (i == 0) 285f else 205f, false, paint)
        }

        val sweepR = base * if (coreMode) 0.98f else 0.9f
        bounds.set(cx - sweepR, cy - sweepR, cx + sweepR, cy + sweepR)
        paint.color = Color.argb(if (coreMode) 145 else 32, Color.red(secondary), Color.green(secondary), Color.blue(secondary))
        paint.strokeWidth = (if (coreMode) 2.1f else 1.1f) * unit
        canvas.drawArc(bounds, t * 360f, 32f, false, paint)

        for (i in 0 until 7) {
            val phase = t * 6.28318f + i * 0.897f
            val radius = base * (0.52f + (i % 3) * 0.18f)
            val px = cx + kotlin.math.cos(phase.toDouble()).toFloat() * radius
            val py = cy + sin(phase) * radius
            paint.style = Paint.Style.FILL
            paint.color = Color.argb(if (coreMode) 190 else 45, Color.red(secondary), Color.green(secondary), Color.blue(secondary))
            canvas.drawCircle(px, py, (if (coreMode) 2.2f else 1.3f) * unit, paint)
        }

        if (coreMode) {
            paint.style = Paint.Style.STROKE
            paint.strokeWidth = 1.4f * unit
            paint.color = Color.argb(170, Color.red(accent), Color.green(accent), Color.blue(accent))
            canvas.drawCircle(cx, cy, base * 0.28f, paint)
            paint.style = Paint.Style.FILL
            paint.color = Color.argb(22, Color.red(secondary), Color.green(secondary), Color.blue(secondary))
            canvas.drawCircle(cx, cy, base * (0.22f + 0.025f * sin(t * 6.28318f)), paint)
            paint.color = Color.argb(210, Color.red(secondary), Color.green(secondary), Color.blue(secondary))
            canvas.drawCircle(cx, cy, 2.8f * unit, paint)
        }
        if (isShown) postInvalidateDelayed(34L)
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        postInvalidateOnAnimation()
    }

    override fun onVisibilityChanged(changedView: View, visibility: Int) {
        super.onVisibilityChanged(changedView, visibility)
        if (visibility == VISIBLE && isShown) postInvalidateOnAnimation()
    }
}
