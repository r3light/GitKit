package dev.gitkit.app;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.webkit.*;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
public class MainActivity extends Activity {
  private WebView web;
  private String script;
  @Override public void onCreate(Bundle state){
    super.onCreate(state);
    try(InputStream in=getAssets().open("bookmarklet.js");ByteArrayOutputStream out=new ByteArrayOutputStream()){
      byte[] buf=new byte[8192];int n;while((n=in.read(buf))!=-1)out.write(buf,0,n);
      script=out.toString("UTF-8");
    }catch(Exception e){script="";}
    web=new WebView(this);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setAllowFileAccess(false);
    web.getSettings().setAllowContentAccess(false);
    web.getSettings().setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    CookieManager.getInstance().setAcceptCookie(true);
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new WebViewClient(){
      @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req){
        Uri uri=req.getUrl();String host=uri.getHost();String scheme=uri.getScheme();
        if("https".equals(scheme)&&("github.com".equals(host)||(host!=null&&host.endsWith(".github.com"))))return false;
        try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(Exception ignored){}
        return true;
      }
      @Override public void onPageFinished(WebView view,String url){
        if(url!=null&&(url.equals("https://github.com")||url.startsWith("https://github.com/")))view.evaluateJavascript(script,null);
      }
    });
    setContentView(web);
    if(state==null)web.loadUrl("https://github.com/");
    else web.restoreState(state);
  }
  @Override protected void onSaveInstanceState(Bundle b){web.saveState(b);super.onSaveInstanceState(b);}
  @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else super.onBackPressed();}
  @Override protected void onDestroy(){web.destroy();super.onDestroy();}
}