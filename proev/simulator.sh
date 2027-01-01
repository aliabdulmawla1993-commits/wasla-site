#!/bin/bash
# Starter en Android-simulator på GitHub og prøver appen (ud/MitNour-test.apk) på den.  bash proev/simulator.sh <Androids api-nummer>
set -e
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm4all.rules && sudo udevadm control --reload-rules && sudo udevadm trigger --name-match=kvm
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator
export ANDROID_AVD_HOME=$HOME/.android/avd; mkdir -p $ANDROID_AVD_HOME
I="system-images;android-$1;google_apis;x86_64"
# Den nyeste Android hedder noget med punktum
L=$(sdkmanager --list 2>/dev/null | grep -oE "system-images;android-$1(\.[0-9]+)?;google_apis(_ps16k)?;x86_64" | sort -u || true); echo "$L"; echo "$L" | grep -qxF "$I" || I=$(echo "$L" | head -1)
sudo rm -rf /usr/share/dotnet /opt/ghc /usr/local/share/boost /opt/hostedtoolcache/CodeQL
yes | sdkmanager "$I" emulator platform-tools >/dev/null
echo no | avdmanager create avd -n t -k "$I" -d pixel_6
echo "disk.dataPartition.size=4G" >> $ANDROID_AVD_HOME/t.avd/config.ini
emulator -avd t -no-window -gpu swiftshader_indirect -no-snapshot -no-boot-anim -camera-back none -memory 4096 -cores 4 >ud/emulator.txt 2>&1 &
timeout 300 adb wait-for-device shell 'while [ "$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done'
(cd proev && npm i --no-save puppeteer-core@24 && timeout 2900 node ${2:-android.mjs} ../ud) 2>&1 | tee ud/android-proeve.txt; exit ${PIPESTATUS[0]}
