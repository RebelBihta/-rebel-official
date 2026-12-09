package com.therebelofficial.app

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RadialGradient
import android.graphics.Shader
import android.view.View
import android.view.animation.LinearInterpolator
import kotlin.math.PI
import kotlin.math.sin

/**
 * Lightweight REBEL NEXUS ambient motion layer.
 * It animates only while attached and visible; no images, network, or timers are used.
 */
class RebelAmbientView(context: Context, private val palette: RebelThemePalette) : View(context) {
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private var phase = 0f
    private var animator: ValueAnimator? = null
    private data class Particle(val x: Float, val y: Float, val radius: Float, val speed: Float, val offset: Float)
    private val particles = List(22) { i ->
        Particle(
            x = ((i * 37) % 97) / 100f,
            y = ((i * 53) % 101) / 100f,
            radius = 1.2f + (i % 4) * .65f,
            speed = .018f + (i % 5) * .006f,
            offset = (i * .37f) % 1f
        )
    }

    init {
        isClickable = false
        isFocusable = false
        setLayerType(View.LAYER_TYPE_SOFTWARE, null)
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        if (w <= 0f || h <= 0f) return
        canvas.drawColor(palette.background)

        paint.style = Paint.Style.FILL
        paint.shader = RadialGradient(
            w * (.82f + .04f * sin(phase * 2f * PI).toFloat()),
            h * .12f,
            w * .82f,
            intArrayOf(Color.argb(46, Color.red(palette.accent), Color.green(palette.accent), Color.blue(palette.accent)), Color.TRANSPARENT),
            null,
            Shader.TileMode.CLAMP
        )
        canvas.drawRect(0f, 0f, w, h, paint)
        paint.shader = null

        paint.color = Color.argb(22, Color.red(palette.accent), Color.green(palette.accent), Color.blue(palette.accent))
        paint.strokeWidth = 1f
        val sweepX = (phase * 1.35f % 1.45f) * w
        canvas.drawLine(sweepX - w * .18f, 0f, sweepX + w * .12f, h, paint)

        particles.forEach { p ->
            val driftX = sin((phase + p.offset) * 2f * PI).toFloat() * w * .012f
            val y = ((p.y + phase * p.speed * 8f) % 1f) * h
            val alpha = (18 + 20 * (0.5 + 0.5 * sin((phase + p.offset) * 2f * PI))).toInt().coerceIn(12, 38)
            paint.color = Color.argb(alpha, Color.red(palette.foreground), Color.green(palette.foreground), Color.blue(palette.foreground))
            canvas.drawCircle(p.x * w + driftX, y, p.radius * resources.displayMetrics.density, paint)
        }

        paint.color = Color.argb(28, Color.red(palette.accent), Color.green(palette.accent), Color.blue(palette.accent))
        paint.strokeWidth = resources.displayMetrics.density
        canvas.drawLine(w * .06f, h * .29f, w * .23f, h * .29f, paint)
        canvas.drawLine(w * .77f, h * .72f, w * .94f, h * .72f, paint)
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        startMotion()
    }

    override fun onDetachedFromWindow() {
        stopMotion()
        super.onDetachedFromWindow()
    }

    override fun onVisibilityChanged(changedView: View, visibility: Int) {
        super.onVisibilityChanged(changedView, visibility)
        if (visibility == VISIBLE && isAttachedToWindow) startMotion() else stopMotion()
    }

    private fun startMotion() {
        if (animator != null || !isShown) return
        if (!ValueAnimator.areAnimatorsEnabled()) {
            invalidate()
            return
        }
        animator = ValueAnimator.ofFloat(0f, 1f).apply {
            duration = 18000L
            repeatCount = ValueAnimator.INFINITE
            interpolator = LinearInterpolator()
            addUpdateListener {
                phase = it.animatedValue as Float
                invalidate()
            }
            start()
        }
    }

    private fun stopMotion() {
        animator?.cancel()
        animator = null
    }
}
