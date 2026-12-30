package com.vantex.preview;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Message;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Log;
import android.util.Base64;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.Key;
import java.security.KeyStore;
import java.util.Collections;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

import org.json.JSONException;
import org.json.JSONObject;

public final class MainActivity extends Activity {
    private static final String TAG = "VantexPreview";
    private static final String APP_HOST = "appassets.androidplatform.net";
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().setStatusBarColor(Color.rgb(11, 16, 22));
        getWindow().setNavigationBarColor(Color.rgb(11, 16, 22));

        webView = new WebView(this);
        webView.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setSupportMultipleWindows(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        webView.addJavascriptInterface(new CredentialBridge(this), "AndroidCredentials");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(
                    WebView view,
                    WebResourceRequest request
            ) {
                Uri uri = request.getUrl();
                if (!"https".equals(uri.getScheme()) || !APP_HOST.equals(uri.getHost())) {
                    return super.shouldInterceptRequest(view, request);
                }
                return loadAsset(uri.getPath());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if ("https".equals(uri.getScheme()) && APP_HOST.equals(uri.getHost())) {
                    return false;
                }
                openExternal(uri);
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onCreateWindow(
                    WebView view,
                    boolean isDialog,
                    boolean isUserGesture,
                    Message resultMsg
            ) {
                WebView popup = new WebView(MainActivity.this);
                popup.setWebViewClient(new WebViewClient() {
                    @Override
                    public boolean shouldOverrideUrlLoading(
                            WebView view,
                            WebResourceRequest request
                    ) {
                        openExternal(request.getUrl());
                        view.destroy();
                        return true;
                    }
                });
                WebView.WebViewTransport transport =
                        (WebView.WebViewTransport) resultMsg.obj;
                transport.setWebView(popup);
                resultMsg.sendToTarget();
                return true;
            }
        });

        setContentView(webView);
        webView.loadUrl("https://" + APP_HOST + "/app-login.html");
    }

    private WebResourceResponse loadAsset(String requestPath) {
        if (requestPath == null) {
            return notFound();
        }

        String path = requestPath;
        while (path.startsWith("/")) {
            path = path.substring(1);
        }
        if (path.isEmpty() || path.endsWith("/")) {
            path += "index.html";
        }
        for (String segment : path.split("/")) {
            if (".".equals(segment) || "..".equals(segment)) {
                return notFound();
            }
        }

        try {
            InputStream stream = getAssets().open(path);
            return new WebResourceResponse(contentType(path), "UTF-8", stream);
        } catch (IOException exception) {
            Log.w(TAG, "Unable to load bundled asset: " + path, exception);
            return notFound();
        }
    }

    private static String contentType(String path) {
        String lowerPath = path.toLowerCase();
        if (lowerPath.endsWith(".html")) return "text/html";
        if (lowerPath.endsWith(".css")) return "text/css";
        if (lowerPath.endsWith(".js")) return "application/javascript";
        if (lowerPath.endsWith(".svg")) return "image/svg+xml";
        if (lowerPath.endsWith(".png")) return "image/png";
        if (lowerPath.endsWith(".jpg") || lowerPath.endsWith(".jpeg")) return "image/jpeg";
        return "application/octet-stream";
    }

    private static WebResourceResponse notFound() {
        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                404,
                "Not Found",
                Collections.emptyMap(),
                new ByteArrayInputStream(new byte[0])
        );
    }

    private void openExternal(Uri uri) {
        String scheme = uri.getScheme();
        if (!"http".equals(scheme) && !"https".equals(scheme)) {
            return;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (ActivityNotFoundException exception) {
            Log.w(TAG, "No app can open link: " + uri, exception);
            Toast.makeText(this, "No app can open this link.", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private static final class CredentialBridge {
        private static final String PREFERENCES_NAME = "vantex_login";
        private static final String KEY_ALIAS = "com.vantex.preview.login";
        private static final String CIPHERTEXT_KEY = "ciphertext";
        private static final String IV_KEY = "iv";
        private static final int GCM_TAG_LENGTH_BITS = 128;

        private final SharedPreferences preferences;

        CredentialBridge(Context context) {
            preferences = context.getApplicationContext().getSharedPreferences(
                    PREFERENCES_NAME,
                    Context.MODE_PRIVATE
            );
        }

        @JavascriptInterface
        public String load() {
            String ciphertext = preferences.getString(CIPHERTEXT_KEY, null);
            String encodedIv = preferences.getString(IV_KEY, null);
            if (ciphertext == null && encodedIv == null) {
                return "{\"ok\":true,\"saved\":false}";
            }
            if (ciphertext == null || encodedIv == null) {
                return failure("Saved login details are incomplete.", null);
            }

            try {
                byte[] iv = Base64.decode(encodedIv, Base64.NO_WRAP);
                Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
                cipher.init(Cipher.DECRYPT_MODE, getKey(false), new GCMParameterSpec(
                        GCM_TAG_LENGTH_BITS,
                        iv
                ));
                byte[] cleartext = cipher.doFinal(Base64.decode(ciphertext, Base64.NO_WRAP));
                JSONObject stored = new JSONObject(new String(cleartext, StandardCharsets.UTF_8));
                JSONObject response = new JSONObject();
                response.put("ok", true);
                response.put("saved", true);
                response.put("email", stored.getString("email"));
                response.put("password", stored.getString("password"));
                return response.toString();
            } catch (GeneralSecurityException | IOException | JSONException | IllegalArgumentException exception) {
                return failure("Unable to decrypt saved login details.", exception);
            }
        }

        @JavascriptInterface
        public String save(String email, String password) {
            if (email == null || email.trim().isEmpty() || password == null || password.isEmpty()) {
                return failure("Enter an email and password before saving.", null);
            }

            try {
                JSONObject stored = new JSONObject();
                stored.put("email", email);
                stored.put("password", password);
                Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
                cipher.init(Cipher.ENCRYPT_MODE, getKey(true));
                String encodedIv = Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP);
                String ciphertext = Base64.encodeToString(
                        cipher.doFinal(stored.toString().getBytes(StandardCharsets.UTF_8)),
                        Base64.NO_WRAP
                );
                boolean saved = preferences.edit()
                        .putString(CIPHERTEXT_KEY, ciphertext)
                        .putString(IV_KEY, encodedIv)
                        .commit();
                if (!saved) {
                    return failure("Unable to save login details on this device.", null);
                }
                return "{\"ok\":true,\"saved\":true}";
            } catch (GeneralSecurityException | IOException | JSONException exception) {
                return failure("Unable to encrypt login details on this device.", exception);
            }
        }

        @JavascriptInterface
        public String clear() {
            boolean cleared = preferences.edit()
                    .remove(CIPHERTEXT_KEY)
                    .remove(IV_KEY)
                    .commit();
            if (!cleared) {
                return failure("Unable to remove saved login details from this device.", null);
            }
            return "{\"ok\":true,\"saved\":false}";
        }

        private static SecretKey getKey(boolean createIfMissing)
                throws GeneralSecurityException, IOException {
            KeyStore keyStore = KeyStore.getInstance("AndroidKeyStore");
            keyStore.load(null);
            if (keyStore.containsAlias(KEY_ALIAS)) {
                Key key = keyStore.getKey(KEY_ALIAS, null);
                if (key instanceof SecretKey) {
                    return (SecretKey) key;
                }
                throw new GeneralSecurityException("Stored encryption key is unavailable.");
            }
            if (!createIfMissing) {
                throw new GeneralSecurityException("Encryption key is unavailable.");
            }

            KeyGenerator keyGenerator = KeyGenerator.getInstance(
                    KeyProperties.KEY_ALGORITHM_AES,
                    "AndroidKeyStore"
            );
            keyGenerator.init(new KeyGenParameterSpec.Builder(
                    KEY_ALIAS,
                    KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT
            )
                    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                    .setRandomizedEncryptionRequired(true)
                    .build());
            return keyGenerator.generateKey();
        }

        private static String failure(String message, Exception exception) {
            if (exception == null) {
                Log.e(TAG, message);
            } else {
                Log.e(TAG, message, exception);
            }
            return "{\"ok\":false,\"error\":" + JSONObject.quote(message) + "}";
        }
    }
}
