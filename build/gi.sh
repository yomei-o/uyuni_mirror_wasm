#!/bin/sh
# docs/gi.bin: bake the scene in Node, then path-trace the probe volume on the CPU.
#   RAYS=48 (per probe and lobe)  KC_THREADS=1
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
(cd bake && node bake.mjs ../.cache/scene.bin)
[ -x build/native/gibake.exe ] || sh build/native.sh
./build/native/gibake.exe .cache/scene.bin docs/sky.bin docs/gi.bin "${RAYS:-48}"
# sunset: same scene, the evening sky and sun (bake/sky.mjs with SUN=... EVE=1)
[ -f docs/sky_eve.bin ] && ./build/native/gibake.exe .cache/scene.bin docs/sky_eve.bin docs/gi_eve.bin "${RAYS:-48}"
