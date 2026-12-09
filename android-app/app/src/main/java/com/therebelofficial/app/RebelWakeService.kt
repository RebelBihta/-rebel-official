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
  const val ACTION_START="com.therebelofficial.app.action.WAKE_START"
  const val ACTION_STOP="com.therebelofficial.app.action.WAKE_STOP"
  const val ACTION_COMMAND="com.therebelofficial.app.action.WAKE_COMMAND"
  const val EXTRA_COMMAND="command"
  private const val CHANNEL_ID="rebel_wake_channel"
  private const val NOTIFICATION_ID=8402
 }
 private val handler=Handler(Looper.getMainLooper())
 private var recognizer:SpeechRecognizer?=null
 private var tts:TextToSpeech?=null
 private var ttsReady=false
 private var active=false
 private var awaitingCommand=false
 private var restartTask:Runnable?=null
 private val preferences by lazy { getSharedPreferences("rebel_app_v2",Context.MODE_PRIVATE) }
 override fun onCreate(){super.onCreate();createChannel();tts=TextToSpeech(this){s->if(s==TextToSpeech.SUCCESS){ttsReady=true;tts?.setLanguage(Locale("hi","IN"))}}}
 override fun onStartCommand(intent:Intent?,flags:Int,startId:Int):Int{
  if(intent?.action==ACTION_STOP){stopSelf();return START_NOT_STICKY}
  if(checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)!=PackageManager.PERMISSION_GRANTED){stopSelf();return START_NOT_STICKY}
  if(!active){active=true;val n=notification("Listening for Hey REBEL");if(Build.VERSION.SDK_INT>=29)startForeground(NOTIFICATION_ID,n,ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE) else startForeground(NOTIFICATION_ID,n);preferences.edit().putBoolean("rebel_wake_enabled",true).apply();listen()}
  return START_NOT_STICKY
 }
 private fun createChannel(){if(Build.VERSION.SDK_INT>=26){val c=NotificationChannel(CHANNEL_ID,"REBEL AI voice assistant",NotificationManager.IMPORTANCE_LOW);c.description="Visible status and stop control for Hey REBEL";c.setShowBadge(false);(getSystemService(NOTIFICATION_SERVICE) as NotificationManager).createNotificationChannel(c)}}
 private fun notification(status:String):Notification{
  val open=PendingIntent.getActivity(this,8403,Intent(this,MainActivity::class.java).putExtra("rebel_open_ai",true),PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
  val stop=PendingIntent.getService(this,8404,Intent(this,RebelWakeService::class.java).setAction(ACTION_STOP),PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
  val b=if(Build.VERSION.SDK_INT>=26)Notification.Builder(this,CHANNEL_ID) else Notification.Builder(this)
  return b.setSmallIcon(android.R.drawable.ic_btn_speak_now).setContentTitle("REBEL AI · Always Listen").setContentText(status).setContentIntent(open).setOngoing(true).setCategory(Notification.CATEGORY_SERVICE).addAction(Notification.Action.Builder(null,"STOP",stop).build()).build()
 }
 private fun status(s:String){(getSystemService(NOTIFICATION_SERVICE) as NotificationManager).notify(NOTIFICATION_ID,notification(s))}
 private fun listen(){
  if(!active)return
  if(!SpeechRecognizer.isRecognitionAvailable(this)){status("Speech recognition unavailable on this device");stopSelf();return}
  try{
   recognizer?.destroy()
   recognizer=SpeechRecognizer.createSpeechRecognizer(this).apply{
    setRecognitionListener(object:RecognitionListener{
     override fun onReadyForSpeech(p:Bundle?){}
     override fun onBeginningOfSpeech(){}
     override fun onRmsChanged(v:Float){}
     override fun onBufferReceived(b:ByteArray?){}
     override fun onEndOfSpeech(){}
     override fun onEvent(t:Int,p:Bundle?){}
     override fun onPartialResults(p:Bundle?){}
     override fun onError(e:Int){if(!active)return;if(e==SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS){stopSelf();return};restart(1000)}
     override fun onResults(b:Bundle?){if(!active)return;val spoken=b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull().orEmpty().trim();if(spoken.isNotBlank())handle(spoken);restart(if(awaitingCommand)2400 else 550)}
    })
   }
   val i=Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply{putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);putExtra(RecognizerIntent.EXTRA_LANGUAGE,"hi-IN");putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE,"hi-IN");putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS,false);putExtra(RecognizerIntent.EXTRA_MAX_RESULTS,3);putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE,true);putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE,packageName)}
   recognizer?.startListening(i)
  }catch(_:Exception){restart(1800)}
 }
 private fun handle(raw:String){
  val text=raw.lowercase(Locale.ROOT).replace(Regex("[^\\p{L}\\p{N} ]")," ").replace(Regex("\\s+")," ").trim()
  if(!awaitingCommand){
   val m=Regex("\\bhey\\s+(rebel|rebal|rebell)\\b|हे\\s*(रेबल|रेबेल|रिबेल)").find(text)?:return
   val rest=text.removeRange(m.range).trim();awaitingCommand=true;status("Wake phrase detected · speak your command")
   if(ttsReady)tts?.speak("जी बॉस, बोलिए?",TextToSpeech.QUEUE_FLUSH,null,"rebel-wake-prompt")
   if(rest.length>=3){deliver(rest);awaitingCommand=false}
   handler.postDelayed({if(active&&awaitingCommand){awaitingCommand=false;status("Listening for Hey REBEL");listen()}},12000)
   return
  }
  if(text.length>=2){deliver(raw);awaitingCommand=false;status("Command captured · open REBEL AI")}
 }
 private fun deliver(text:String){preferences.edit().putString("rebel_wake_pending_text",text).apply();sendBroadcast(Intent(ACTION_COMMAND).setPackage(packageName).putExtra(EXTRA_COMMAND,text))}
 private fun restart(ms:Long){if(!active)return;restartTask?.let{handler.removeCallbacks(it)};restartTask=Runnable{listen()};handler.postDelayed(restartTask!!,ms)}
 override fun onDestroy(){active=false;restartTask?.let{handler.removeCallbacks(it)};recognizer?.cancel();recognizer?.destroy();recognizer=null;tts?.stop();tts?.shutdown();tts=null;preferences.edit().putBoolean("rebel_wake_enabled",false).apply();(getSystemService(NOTIFICATION_SERVICE) as NotificationManager).cancel(NOTIFICATION_ID);super.onDestroy()}
 override fun onBind(intent:Intent?):IBinder?=null
}