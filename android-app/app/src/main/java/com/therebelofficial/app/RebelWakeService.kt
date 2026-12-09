package com.therebelofficial.app

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import java.util.Locale

class RebelWakeService : Service() {
    companion object {
        const val ACTION_START = "com.therebelofficial.app.action.WAKE_START"
        const val ACTION_STOP = "com.therebelofficial.app.action.WAKE_STOP"
        const val ACTION_COMMAND = "com.therebelofficial.app.action.WAKE_COMMAND"
        const val EXTRA_COMMAND = "command"
        private const val CHANNEL_ID = "rebel_wake_channel"
        private const val NOTIFICATION_ID = 8402
    }

    private val handler = Handler(Looper.getMainLooper())
    private var recognizer: SpeechRecognizer? = null
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var active = false
    private var awaitingCommand = false
    private var promptSpoken = false
    private var restartTask: Runnable? = null
    private var commandTimeoutTask: Runnable? = null
    private var lastStatus = ""

    private val preferences by lazy {
        getSharedPreferences("rebel_app_v2", Context.MODE_PRIVATE)
    }

    override fun onCreate() {
        super.onCreate()
        createChannel()
        tts = TextToSpeech(this) { result ->
            if (result == TextToSpeech.SUCCESS) {
                val languageResult = tts?.setLanguage(Locale("hi", "IN"))
                ttsReady = languageResult != TextToSpeech.LANG_MISSING_DATA &&
                    languageResult != TextToSpeech.LANG_NOT_SUPPORTED
                if (awaitingCommand) speakWakePrompt()
            } else {
                ttsReady = false
                if (active) status("Wake detected · voice output unavailable")
            }
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_STOP) {
            stopSelf()
            return START_NOT_STICKY
        }
        if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            status("Microphone permission missing")
            stopSelf()
            return START_NOT_STICKY
        }
        if (!active) {
            active = true
            val notification = notification("Starting speech recognition…")
            if (Build.VERSION.SDK_INT >= 29) {
                startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE)
            } else {
                startForeground(NOTIFICATION_ID, notification)
            }
            preferences.edit().putBoolean("rebel_wake_enabled", true).apply()
            listen()
        }
        return START_NOT_STICKY
    }

    private fun createChannel() {
        if (Build.VERSION.SDK_INT >= 26) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "REBEL AI voice assistant",
                NotificationManager.IMPORTANCE_LOW
            )
            channel.description = "Live speech recognition status and stop control"
            channel.setShowBadge(false)
            (getSystemService(NOTIFICATION_SERVICE) as NotificationManager).createNotificationChannel(channel)
        }
    }

    private fun notification(message: String): Notification {
        val openIntent = PendingIntent.getActivity(
            this,
            8403,
            Intent(this, MainActivity::class.java).putExtra("rebel_open_ai", true),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val stopIntent = PendingIntent.getService(
            this,
            8404,
            Intent(this, RebelWakeService::class.java).setAction(ACTION_STOP),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val builder = if (Build.VERSION.SDK_INT >= 26) {
            Notification.Builder(this, CHANNEL_ID)
        } else {
            Notification.Builder(this)
        }
        return builder
            .setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .setContentTitle("REBEL AI · Always Listen")
            .setContentText(message)
            .setContentIntent(openIntent)
            .setOngoing(true)
            .setCategory(Notification.CATEGORY_SERVICE)
            .addAction(Notification.Action.Builder(null, "STOP", stopIntent).build())
            .build()
    }

    private fun status(message: String) {
        if (message == lastStatus) return
        lastStatus = message
        (getSystemService(NOTIFICATION_SERVICE) as NotificationManager)
            .notify(NOTIFICATION_ID, notification(message))
    }

    private fun listen() {
        if (!active) return
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            status("Speech recognition unavailable · install/update Google speech services")
            scheduleRestart(5000)
            return
        }

        try {
            recognizer?.setRecognitionListener(null)
            recognizer?.cancel()
            recognizer?.destroy()
            recognizer = null

            val currentRecognizer = SpeechRecognizer.createSpeechRecognizer(this)
            recognizer = currentRecognizer
            currentRecognizer.setRecognitionListener(object : RecognitionListener {
                override fun onReadyForSpeech(params: Bundle?) {
                    if (active) status(if (awaitingCommand) "Mic ready · speak your command" else "Mic ready · say Hey REBEL")
                }

                override fun onBeginningOfSpeech() {
                    if (active) status("Hearing your voice…")
                }

                override fun onRmsChanged(rmsdB: Float) {}
                override fun onBufferReceived(buffer: ByteArray?) {}
                override fun onEndOfSpeech() {
                    if (active) status("Processing speech…")
                }
                override fun onEvent(eventType: Int, params: Bundle?) {}
                override fun onPartialResults(partialResults: Bundle?) {}

                override fun onError(error: Int) {
                    if (!active) return
                    if (error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {
                        status("Microphone permission denied")
                        stopSelf()
                        return
                    }
                    status("Speech error: ${errorLabel(error)} · retrying")
                    scheduleRestart(if (error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY) 1800 else 900)
                }

                override fun onResults(results: Bundle?) {
                    if (!active) return
                    val spoken = results
                        ?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                        ?.firstOrNull()
                        .orEmpty()
                        .trim()
                    if (spoken.isNotBlank()) {
                        status("Heard: ${spoken.take(55)}")
                        handle(spoken)
                    } else {
                        status("No words detected · retrying")
                    }
                    scheduleRestart(if (awaitingCommand) 450 else 650)
                }
            })

            val language = if (awaitingCommand) "hi-IN" else "en-IN"
            val speechIntent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                putExtra(RecognizerIntent.EXTRA_LANGUAGE, language)
                putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, language)
                putExtra(RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE, false)
                putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
                putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5)
                // Do not force offline mode: many devices have no downloaded offline Hindi/English model.
                putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, false)
                putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, packageName)
            }
            currentRecognizer.startListening(speechIntent)
        } catch (exception: Exception) {
            status("Could not start speech: ${exception.message?.take(55) ?: "unknown error"}")
            scheduleRestart(1800)
        }
    }

    private fun handle(raw: String) {
        val spoken = raw.lowercase(Locale.ROOT)
            .replace(Regex("[^\\p{L}\\p{N} ]"), " ")
            .replace(Regex("\\s+"), " ")
            .trim()

        if (!awaitingCommand) {
            val wakeMatch = Regex(
                "\\bhey\\s+(rebel|rebal|rebell|rabble|rubble|rebelai)\\b|हे\\s*(रेबल|रेबेल|रिबेल)"
            ).find(spoken) ?: return

            val remainder = spoken.removeRange(wakeMatch.range).trim()
            awaitingCommand = true
            promptSpoken = false
            status("Wake phrase detected · listening for command")
            speakWakePrompt()

            commandTimeoutTask?.let { handler.removeCallbacks(it) }
            commandTimeoutTask = Runnable {
                if (active && awaitingCommand) {
                    awaitingCommand = false
                    promptSpoken = false
                    status("Command timed out · say Hey REBEL")
                    scheduleRestart(350)
                }
            }
            handler.postDelayed(commandTimeoutTask!!, 10000)

            if (remainder.length >= 3) {
                deliver(remainder)
                awaitingCommand = false
                commandTimeoutTask?.let { handler.removeCallbacks(it) }
                status("Command captured · opening REBEL AI")
            }
            return
        }

        if (spoken.length >= 2) {
            deliver(raw)
            awaitingCommand = false
            promptSpoken = false
            commandTimeoutTask?.let { handler.removeCallbacks(it) }
            status("Command captured · opening REBEL AI")
        }
    }

    private fun speakWakePrompt() {
        if (!active || !awaitingCommand || promptSpoken || !ttsReady) return
        promptSpoken = true
        tts?.speak("जी बॉस, बोलिए?", TextToSpeech.QUEUE_FLUSH, null, "rebel-wake-prompt")
    }

    private fun deliver(text: String) {
        preferences.edit().putString("rebel_wake_pending_text", text).apply()
        sendBroadcast(
            Intent(ACTION_COMMAND)
                .setPackage(packageName)
                .putExtra(EXTRA_COMMAND, text)
        )
    }

    private fun scheduleRestart(delayMs: Long) {
        if (!active) return
        restartTask?.let { handler.removeCallbacks(it) }
        restartTask = Runnable {
            if (active) listen()
        }
        handler.postDelayed(restartTask!!, delayMs)
    }

    private fun errorLabel(error: Int): String = when (error) {
        SpeechRecognizer.ERROR_NETWORK_TIMEOUT -> "network timeout"
        SpeechRecognizer.ERROR_NETWORK -> "network unavailable"
        SpeechRecognizer.ERROR_AUDIO -> "audio input error"
        SpeechRecognizer.ERROR_SERVER -> "recognition server error"
        SpeechRecognizer.ERROR_CLIENT -> "recognizer client reset"
        SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> "no speech detected"
        SpeechRecognizer.ERROR_NO_MATCH -> "speech not understood"
        SpeechRecognizer.ERROR_RECOGNIZER_BUSY -> "recognizer busy"
        SpeechRecognizer.ERROR_TOO_MANY_REQUESTS -> "too many requests"
        SpeechRecognizer.ERROR_SERVER_DISCONNECTED -> "server disconnected"
        SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED -> "language unsupported"
        SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE -> "language pack unavailable"
        else -> "code $error"
    }

    override fun onDestroy() {
        active = false
        restartTask?.let { handler.removeCallbacks(it) }
        commandTimeoutTask?.let { handler.removeCallbacks(it) }
        recognizer?.setRecognitionListener(null)
        recognizer?.cancel()
        recognizer?.destroy()
        recognizer = null
        tts?.stop()
        tts?.shutdown()
        tts = null
        preferences.edit().putBoolean("rebel_wake_enabled", false).apply()
        (getSystemService(NOTIFICATION_SERVICE) as NotificationManager).cancel(NOTIFICATION_ID)
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
