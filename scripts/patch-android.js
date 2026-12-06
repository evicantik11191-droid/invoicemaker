// Menyalin PrintPlugin.java ke proyek Android hasil "npx cap add android"
// dan mendaftarkannya di MainActivity. Jalankan dari folder utama proyek:
//   node scripts/patch-android.js
const fs = require('fs');
const path = require('path');

const cfg = JSON.parse(fs.readFileSync('capacitor.config.json', 'utf8'));
const pkg = cfg.appId;
const dir = path.join('android', 'app', 'src', 'main', 'java', ...pkg.split('.'));

if (!fs.existsSync(dir)) {
  console.error('Folder Android tidak ditemukan: ' + dir + '\nJalankan "npx cap add android" dulu.');
  process.exit(1);
}

const plugin = fs
  .readFileSync(path.join('android-plugin', 'PrintPlugin.java'), 'utf8')
  .replace(/^package .*;/m, 'package ' + pkg + ';');
fs.writeFileSync(path.join(dir, 'PrintPlugin.java'), plugin);

const main = `package ${pkg};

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
fs.writeFileSync(path.join(dir, 'MainActivity.java'), main);
console.log('Patch Android selesai: ' + dir);
