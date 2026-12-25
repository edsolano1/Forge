#!/bin/bash
# Puts the newest phone and watch builds on the owner's phone and watch. Run it after EVERY
# Android or watch build, without asking him first (owner, 20 Dec 2026: "You don't have to tell me
# or ask me to install. Always install whatever you need to on these two apps").
#
#   tools/install.sh            # both, only where the build is newer than what is on the device
#   tools/install.sh --force    # reinstall even when the version is the same
#   tools/install.sh --auto     # what the "Forge auto install" Windows task runs every 10 minutes
#
# --auto is the automatic update (owner: "If you're able to auto update, that's better"). It does
# nothing at all, not even look for the devices, until a build is newer than the one it last put
# on that device (tools/.installed-<Phone|Watch>.txt), so it never pokes his devices for no
# reason. When there is a newer build it looks for the device each run and installs the moment
# it is on the home Wi-Fi. What it did goes to tools/.install-log.txt.
#
# It finds each device over Wi-Fi by name (mdns), so no pairing code is needed while wireless
# debugging is on and the computer is still trusted. It installs with `install -r` and never
# uninstalls: uninstalling would wipe his saved workouts. If Forge is open on a device he may be
# mid-set, so that device is skipped and the script says so. Afterward it checks the settings he
# keeps: portrait with auto-rotate off on both; the watch keeps stay-awake and Auto Wi-Fi as is.
set -u
export PATH="/c/Android/Sdk/platform-tools:$PATH"
DIR="$(cd "$(dirname "$0")" && pwd)"
AND="$DIR/../../Arcanum-Android/android"
PKG=com.edsolano.arcanum
FORCE=0; [ "${1:-}" = "--force" ] && FORCE=1
AUTO=0; [ "${1:-}" = "--auto" ] && AUTO=1
if [ "$AUTO" = 1 ]; then
  LOCK="$DIR/.install-lock"; mkdir "$LOCK" 2>/dev/null || { [ -n "$(find "$LOCK" -maxdepth 0 -mmin +30)" ] && rmdir "$LOCK" && mkdir "$LOCK"; } || exit 0
  trap 'rmdir "$LOCK"' EXIT
  exec >> "$DIR/.install-log.txt" 2>&1
  say(){ echo "$(date '+%m-%d %H:%M') $*"; }
else say(){ echo "$*"; }; fi

find_dev(){  # $1 = serial, $2 = Phone or Watch; prints the adb serial, connecting over mdns if needed
  local s; s=$(adb devices | awk -v k="$1" 'index($1,k)&&$2=="device"{print $1;exit}')
  if [ -z "$s" ]; then
    local ip; ip=$(timeout 10 adb mdns services 2>/dev/null | awk -v k="$1" 'index($1,k)&&$2=="_adb-tls-connect._tcp"{print $3;exit}')
    [ -n "$ip" ] && timeout 15 adb connect "$ip" >/dev/null 2>&1 && sleep 2
    s=$(adb devices | awk -v k="$1" 'index($1,k)&&$2=="device"{print $1;exit}')
    [ -z "$s" ] && [ -n "$ip" ] && s=$(adb devices | awk -v k="$ip" '$1==k&&$2=="device"{print $1;exit}')
    # A watch that is half asleep does not announce itself but still answers where it was last seen
    # (25 Dec 2026). The address could belong to something else by now, so the serial has to match.
    if [ -z "$s" ] && [ -z "$ip" ] && [ -f "$DIR/.addr-$2.txt" ]; then
      ip=$(cat "$DIR/.addr-$2.txt"); timeout 12 adb connect "$ip" >/dev/null 2>&1 && sleep 2
      s=$(adb devices | awk -v k="$ip" '$1==k&&$2=="device"{print $1;exit}')
      [ -n "$s" ] && [ "$(timeout 10 adb -s "$s" shell getprop ro.serialno </dev/null 2>/dev/null | tr -d '\r')" != "$1" ] && s=""
    fi
    [ -n "$s" ] && [ -n "$ip" ] && echo "$ip" > "$DIR/.addr-$2.txt"
  fi
  echo "$s"
}
apk_code(){ grep -o '"versionCode": *[0-9]*' "$1" | grep -o '[0-9]*$'; }
apk_name(){ grep -o '"versionName": *"[^"]*"' "$1" | sed 's/.*"\([^"]*\)"$/\1/'; }
dev_code(){ adb -s "$1" shell dumpsys package $PKG 2>/dev/null </dev/null | grep -o 'versionCode=[0-9]*' | head -1 | cut -d= -f2; }
fixrot(){  # portrait, auto-rotate off: both devices are kept this way
  for k in accelerometer_rotation user_rotation; do
    v=$(adb -s "$1" shell settings get system $k </dev/null | tr -d '\r')
    [ "$v" != "0" ] && adb -s "$1" shell settings put system $k 0 </dev/null && echo "  put $k back to 0 (was $v)"
  done
}

one(){  # $1 label, $2 serial fragment, $3 module dir
  local meta="$AND/$3/build/outputs/apk/debug/output-metadata.json" apk
  apk="$AND/$3/build/outputs/apk/debug/$([ "$3" = app ] && echo app-debug.apk || echo wear-debug.apk)"
  [ -f "$apk" ] || { echo "$1: no build found at $apk"; return 1; }
  local want name s have
  want=$(apk_code "$meta"); name=$(apk_name "$meta")
  local st="$DIR/.installed-$1.txt"
  [ "$AUTO" = 1 ] && [ -f "$st" ] && [ "$(cat "$st")" -ge "$want" ] 2>/dev/null && return 0
  s=$(find_dev "$2" "$1")
  [ -z "$s" ] && [ "$AUTO" = 1 ] && return 1
  [ -z "$s" ] && { echo "$1: not reachable over Wi-Fi (wireless debugging off, or another network). $name not installed."; return 1; }
  [ -f "$DIR/.device-${s//[^A-Za-z0-9._-]/_}.txt" ] || bash "$DIR/device-settings.sh" save "$s" >/dev/null
  have=$(dev_code "$s")
  if [ "$FORCE" = 0 ] && [ -n "$have" ] && [ "$have" -ge "$want" ]; then echo "$have" > "$st"; [ "$AUTO" = 1 ] || say "$1: already on $have, build is $want. Nothing to do."; return 0; fi
  if adb -s "$s" shell dumpsys activity activities </dev/null 2>/dev/null | grep -E 'mResumedActivity|topResumedActivity' | grep -q "$PKG"; then
    say "$1: Forge is open on screen, so $name waits (he may be mid-set). Run this again once it is closed."; return 1
  fi
  local out; out=$(adb -s "$s" install -r "$apk" 2>&1 | tail -1)
  if [ "$out" != "Success" ]; then say "$1: install failed: $out (nothing was uninstalled)"; return 1; fi
  echo "$want" > "$st"; say "$1: installed $name (versionCode $want, was ${have:-none})"
  fixrot "$s"
}
one Phone RFGL70Y15PL app; one Watch RFGLA3490VT wear
exit 0
