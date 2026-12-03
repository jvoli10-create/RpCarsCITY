// Depois de "cap add android": paisagem, tela cheia imersiva, ícone próprio, áudio sem toque.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),a=path.join(root,'android','app','src','main');
if(!fs.existsSync(a)){console.error('Pasta android/ não existe. Rode: npx cap add android');process.exit(1)}
// 1) Manifest: paisagem fixa (sensor) e sem recriar a activity ao girar
const mf=path.join(a,'AndroidManifest.xml');let m=fs.readFileSync(mf,'utf8');
if(!m.includes('screenOrientation')){m=m.replace(/<activity\b/,'<activity android:screenOrientation="sensorLandscape" android:keepScreenOn="true" android:hardwareAccelerated="true"')}
if(!m.includes('largeHeap'))m=m.replace(/<application\b/,'<application android:largeHeap="true"');
fs.writeFileSync(mf,m);
// 2) MainActivity: imersivo + notch + áudio autoplay
const pkgDir=path.join(a,'java','com','rpcarscity','arrancada3d');fs.mkdirSync(pkgDir,{recursive:true});
fs.writeFileSync(path.join(pkgDir,'MainActivity.java'),`package com.rpcarscity.arrancada3d;

import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override public void onCreate(Bundle b) {
    super.onCreate(b);
    Window w = getWindow();
    w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    WindowCompat.setDecorFitsSystemWindows(w, false);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = w.getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      w.setAttributes(p);
    }
    try { getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false); } catch (Exception e) {}
    hideBars();
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
  private void hideBars() {
    View d = getWindow().getDecorView();
    WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), d);
    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    c.hide(WindowInsetsCompat.Type.systemBars());
  }
}
`);
// 3) Ícone próprio (PNGs pré-gerados em resources/res)
const res=path.join(a,'res'),src=path.join(root,'resources','res');
for(const d of fs.readdirSync(res))if(d.startsWith('mipmap-anydpi'))fs.rmSync(path.join(res,d),{recursive:true,force:true});
for(const d of fs.readdirSync(src))fs.cpSync(path.join(src,d),path.join(res,d),{recursive:true});
// 4) Nome e fundo preto no tema (evita flash branco)
const st=path.join(res,'values','styles.xml');
if(fs.existsSync(st)){let s=fs.readFileSync(st,'utf8');if(!s.includes('windowFullscreen')){s=s.replace(/(<style name="AppTheme.NoActionBarLaunch"[^>]*>)/,'$1\n        <item name="android:windowFullscreen">true</item>\n        <item name="android:windowBackground">@android:color/black</item>');fs.writeFileSync(st,s)}}
console.log('android/ ajustado.');
