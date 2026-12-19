# ウユニ塩湖 天空の鏡 — WASM software renderer

A first-person walk on the Salar de Uyuni in the rainy season: a few centimetres of still
water over the salt, the sky mirrored to the horizon. Drawn entirely on the CPU (C++ compiled
to WebAssembly) and copied to a Canvas 2D — no WebGL, no WebGPU.

Live: https://yomei-o.github.io/uyuni_mirror_wasm/

The engine is the one from [kamakura_crossing_wasm](https://github.com/yomei-o/kamakura_crossing_wasm),
with these changes for the salt flat:

- **Mirror pass** (`src/render.cpp`, `render()`): the scene is drawn first from the camera
  reflected in the water plane (left-handed view, so the back-face test flips) into a second
  frame on the same pixel grid; the water shader reads that frame at its own pixel, shifted a
  little by the wind ripples. Everything standing on the flat is mirrored, not just the sky.
- **Water shader** (`seaColor`): thin water over white salt with a hexagon ridge pattern;
  mostly mirror at low angles, the salt showing through when looking down.
- **Sky** (`bake/sky.mjs`): the atmosphere's brightness with a high-altitude blue gradient
  for its hue (single scattering alone turns the horizon ochre), clouds from the Poly Haven
  panorama. Bake with `SUN=-0.3,0.45,0.84 node sky.mjs atmos ../docs/sky.bin`; the sunset (`?tod=eve`, T key) with `EVE=1 SUN=-0.75,0.02,-0.66 node sky.mjs atmos ../docs/sky_eve.bin`.
- **Grade** (`post`): saturation and an S-curve after AgX, so the flat reads vivid like a photo.
- **Scene** (`scene/salt.js`): the water disc (30 km) and rocky mountains on the horizon
  (polar heightfields with ridged noise): a craggy peak ~9 km out, Tunupa to the north, low
  ranges all round.
- Thin, clear air (3,650 m): far less haze; brighter exposure and lighter lens effects.

## Build

```sh
cd bake && npm ci && node bake.mjs ../.cache/scene.bin   # scene → KCSN
sh build/native.sh                                        # shot / gibake (native)
KC_THREADS=8 sh build/gi.sh                               # GI volume → docs/gi.bin
sh build/wasm.sh                                          # docs/kc*.js/wasm (emscripten)
cd bake && node web.mjs                                   # docs/app.js
KC_THREADS=8 ./build/native/shot.exe .cache/scene.bin docs out.png 0 0 0 0.05
```

## Credits

Car: ["Toyota Land Cruiser"](https://sketchfab.com/3d-models/toyota-land-cruiser-91b5815c64eb43b0a88f6fdb9df774e4)
by [Renafox](https://sketchfab.com/kryik1023), licensed under
[CC BY-NC 4.0](http://creativecommons.org/licenses/by-nc/4.0/) (non-commercial). Converted with
`tools/car_convert.mjs` (scene/models/landcruiser.js, docs/assets/landcruiser.jpg).


Sky clouds: [kloppenheim_06_puresky](https://polyhaven.com/a/kloppenheim_06_puresky), Poly Haven (CC0).
