// Menyiapkan proyek Android untuk Google Play Store (SDK 35, PrintPlugin, Keystore Signing, ProGuard)
// Dijalankan otomatis oleh GitHub Actions setelah "npx cap add android".
const fs = require('fs');
const path = require('path');

const cfgPath = 'android-config.json';
const capPath = 'capacitor.config.json';

const androidCfg = fs.existsSync(cfgPath)
  ? JSON.parse(fs.readFileSync(cfgPath, 'utf8'))
  : {
      appId: 'com.agastastudio.invoicemaker',
      appName: 'Invoice Maker',
      versionName: '1.1.1',
      versionCode: 3,
      targetSdkVersion: 35,
      minSdkVersion: 23
    };

// 1. Sinkronkan capacitor.config.json
const capCfg = fs.existsSync(capPath) ? JSON.parse(fs.readFileSync(capPath, 'utf8')) : { webDir: 'www' };
capCfg.appId = androidCfg.appId || capCfg.appId || 'com.agastastudio.invoicemaker';
capCfg.appName = androidCfg.appName || capCfg.appName || 'Invoice Maker';
capCfg.webDir = 'www';
fs.writeFileSync(capPath, JSON.stringify(capCfg, null, 2) + '\n');

const pkg = capCfg.appId;
const javaDir = path.join('android', 'app', 'src', 'main', 'java', ...pkg.split('.'));
if (!fs.existsSync(javaDir)) {
  console.error('Folder Android tidak ditemukan: ' + javaDir + '\nJalankan "npx cap add android" dulu.');
  process.exit(1);
}

// 2. Pasang PrintPlugin.java & MainActivity.java
const plugin = fs
  .readFileSync(path.join('android-plugin', 'PrintPlugin.java'), 'utf8')
  .replace(/^package .*;/m, 'package ' + pkg + ';');
fs.writeFileSync(path.join(javaDir, 'PrintPlugin.java'), plugin);

const mainJava = `package ${pkg};

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PrintPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
`;
fs.writeFileSync(path.join(javaDir, 'MainActivity.java'), mainJava);

// 3. Update variables.gradle agar Target SDK 35 (syarat Google Play Store)
const varsPath = path.join('android', 'variables.gradle');
if (fs.existsSync(varsPath)) {
  let vars = fs.readFileSync(varsPath, 'utf8');
  const targetSdk = androidCfg.targetSdkVersion || 35;
  const minSdk = androidCfg.minSdkVersion || 23;
  vars = vars.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = ' + minSdk);
  vars = vars.replace(/compileSdkVersion\s*=\s*\d+/, 'compileSdkVersion = ' + targetSdk);
  vars = vars.replace(/targetSdkVersion\s*=\s*\d+/, 'targetSdkVersion = ' + targetSdk);
  fs.writeFileSync(varsPath, vars);
}

// 4. Patch android/app/build.gradle (versionCode, versionName, release signingConfigs)
const gradlePath = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  const vCode = androidCfg.versionCode || 3;
  const vName = androidCfg.versionName || '1.1.1';
  gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode ' + vCode);
  gradle = gradle.replace(/versionName\s+"[^"]*"/, 'versionName "' + vName + '"');

  if (!gradle.includes('ANDROID_KEYSTORE_PATH')) {
    const signingBlock = `
    signingConfigs {
        release {
            if (System.getenv("ANDROID_KEYSTORE_PATH")) {
                storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
                storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias System.getenv("ANDROID_KEY_ALIAS")
                keyPassword System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }
    buildTypes {`;
    gradle = gradle.replace(/buildTypes\s*\{/, signingBlock);
  }
  gradle = gradle.replace(
    /release\s*\{\s*minifyEnabled\s+\w+/,
    `release {\n            if (System.getenv("ANDROID_KEYSTORE_PATH")) {\n                signingConfig signingConfigs.release\n            }\n            minifyEnabled true\n            shrinkResources true`
  );
  fs.writeFileSync(gradlePath, gradle);
}

// 5. ProGuard rules aman untuk Capacitor & PrintPlugin
const proguardPath = path.join('android', 'app', 'proguard-rules.pro');
const proguardRules = `# Rules aman untuk Capacitor dan PrintPlugin
-keep class ${pkg}.** { *; }
-keep class com.getcapacitor.** { *; }
-keepattributes *Annotation*
`;
fs.writeFileSync(proguardPath, proguardRules);

console.log('Patch Android Play Store selesai:', pkg, 'v' + (androidCfg.versionName || '1.1.1'), '(code ' + (androidCfg.versionCode || 3) + ')');
