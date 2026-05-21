const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..');
const androidDir = path.join(root, 'android');
const isWin = process.platform === 'win32';

const studioJbr = isWin
  ? 'C:\\Program Files\\Android\\Android Studio\\jbr'
  : '/Applications/Android Studio.app/Contents/jbr/Contents/Home';

const env = { ...process.env };
if (fs.existsSync(studioJbr)) {
  env.JAVA_HOME = studioJbr;
}
if (!env.ANDROID_HOME && process.env.LOCALAPPDATA) {
  const sdk = path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk');
  if (fs.existsSync(sdk)) env.ANDROID_HOME = sdk;
}

const variant = process.argv[2] === 'release' ? 'assembleRelease' : 'assembleDebug';
const gradlew = path.join(androidDir, isWin ? 'gradlew.bat' : 'gradlew');

console.log('Syncing web app into Android project...');
const sync = spawnSync(isWin ? 'npm.cmd' : 'npm', ['run', 'cap:sync'], {
  cwd: root,
  stdio: 'inherit',
  shell: isWin,
});
if (sync.status !== 0) process.exit(sync.status || 1);

console.log(`Building APK (${variant})...`);
const build = spawnSync(gradlew, [variant, '--no-daemon'], {
  cwd: androidDir,
  env,
  stdio: 'inherit',
  shell: isWin,
});
if (build.status !== 0) process.exit(build.status || 1);

const sub = variant === 'assembleRelease' ? 'release' : 'debug';
const apk = path.join(androidDir, 'app', 'build', 'outputs', 'apk', sub, `app-${sub}.apk`);
console.log('\nAPK ready:\n' + apk);
