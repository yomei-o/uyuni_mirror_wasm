#!/bin/sh
# docs/gi.bin: bake the scene in Node, then path-trace the probe volume on the CPU.
#   RAYS=48 (per probe and lobe)  KC_THREADS=1
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
(cd bake && node bake.mjs ../.cache/scene.bin)
[ -x build/native/gibake.exe ] || sh build/native.sh
./build/native/gibake.exe .cache/scene.bin docs/sky.bin docs/gi.bin "${RAYS:-48}"
# the other times of day: same scene, their sky and sun (bake/sky.mjs, see README)
for t in eve gold blue; do
  [ -f docs/sky_$t.bin ] && ./build/native/gibake.exe .cache/scene.bin docs/sky_$t.bin docs/gi_$t.bin "${RAYS:-48}"
done
true
