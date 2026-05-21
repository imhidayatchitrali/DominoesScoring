# Build, install, and launch on a connected Android device (uses Android Studio JDK)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$adb = Join-Path $env:ANDROID_HOME "platform-tools\adb.exe"
$apk = Join-Path $root "android\app\build\outputs\apk\debug\app-debug.apk"

Set-Location $root
npm run cap:sync

Set-Location (Join-Path $root "android")
$env:PATH = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:PATH"
.\gradlew.bat assembleDebug --no-daemon

$devices = & $adb devices | Select-String "device$" | Where-Object { $_ -notmatch "List of" }
if (-not $devices) {
  Write-Host "No Android device detected. Enable USB debugging and reconnect."
  exit 1
}

Write-Host "Installing to device..."
& $adb install -r $apk
if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "ADB install blocked (common on Xiaomi/MIUI). Copying APK to Downloads..."
  & $adb push $apk /sdcard/Download/DominoesScoring.apk
  Write-Host "On your phone: open Files -> Download -> DominoesScoring.apk -> Install"
  exit 1
}

& $adb shell am start -n com.dominoes.scoring/.MainActivity
Write-Host "Dominoes Scoring launched."
