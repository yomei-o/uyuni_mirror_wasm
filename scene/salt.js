// The salt flat: a wide disc of water-covered crust (the renderer shades it as a mirror over
// white salt, see seaColor in src/render.cpp) and a low ring of distant ranges on the horizon,
// with Tunupa standing out to the north.
import * as THREE from 'three'
import { WATER_Y } from './world.js'

function waterDisc(group) {
  // Rings dense near the walker, sparse toward the horizon (the shader does the look).
  const rings = 60, seg = 96, pos = [], idx = []
  pos.push(0, WATER_Y, 0)
  for (let r = 1; r <= rings; r++) {
    const rad = 2 * Math.pow(30000 / 2, r / rings)
    for (let s = 0; s < seg; s++) {
      const a = s / seg * Math.PI * 2
      pos.push(Math.cos(a) * rad, WATER_Y, Math.sin(a) * rad)
    }
  }
  for (let s = 0; s < seg; s++) idx.push(0, 1 + (s + 1) % seg, 1 + s)
  for (let r = 1; r < rings; r++) for (let s = 0; s < seg; s++) {
    const a = 1 + (r - 1) * seg + s, b = 1 + (r - 1) * seg + (s + 1) % seg, c = a + seg, d = b + seg
    idx.push(a, b, c, b, d, c)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx); g.computeVertexNormals()
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.05 })
  m.userData.sea = true; m.name = 'mirror'
  const mesh = new THREE.Mesh(g, m)
  mesh.receiveShadow = true
  mesh.userData.noGI = true
  group.add(mesh)
}

// Distant mountains: rocky volcanic hills rising straight out of the flat, each a polar
// heightfield (ridged noise for gullies and crags), from a craggy peak ~9 km away (like the
// one in the photo) to low ranges and Tunupa on the far shore. Their feet sit just below the
// water so the mirror meets them cleanly.
function hash(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x) }
function vnoise(x, y, seed) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi
  const h = (i, j) => hash(i * 157 + j * 311 + seed * 1013)
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v
}
function ridged(x, y, seed) {
  let a = 0, amp = 0.5, f = 1
  for (let o = 0; o < 6; o++) { a += amp * (1 - Math.abs(vnoise(x * f, y * f, seed + o) * 2 - 1)); amp *= 0.5; f *= 2.1 }
  return a
}
function mountain(group, mat, { x, z, rx, rz, h, seed, peak = 0.5, crag = 0.5, NR = 40, NS = 160, freq = 3 }) {
  const pos = [], idx = [], col = []
  for (let i = 0; i <= NR; i++) {
    const r = i / NR
    for (let j = 0; j < NS; j++) {
      const a = j / NS * Math.PI * 2
      const ca = Math.cos(a), sa = Math.sin(a)
      const n = ridged(ca * r * freq + 5, sa * r * freq + 5, seed)
      // gullies running down the flanks: ridged noise along the angle, stronger low down
      const gully = 1 - Math.abs(vnoise(a * NS / 9, r * 2.5, seed + 50) * 2 - 1)
      const prof = Math.pow(Math.max(0, 1 - r), 1.6 + peak) * (1 - crag + crag * n * 1.4) * (1 - 0.12 * gully * r)
      const y = i === NR ? -8 : -2 + h * prof
      pos.push(x + ca * r * rx, y, z + sa * r * rz)
      // volcanic rock: dark brown in the gullies, rust and ochre on the ribs, paler high up
      const t = vnoise(ca * r * 6 + 9, sa * r * 6 + 9, seed + 70)
      const k = 0.75 + 0.35 * n - 0.2 * gully
      col.push((0.9 + 0.25 * t) * k, (0.82 + 0.1 * t) * k, (0.78 - 0.08 * t) * k)
    }
  }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NS; j++) {
    const a = i * NS + j, b = i * NS + (j + 1) % NS, c = a + NS, d = b + NS
    idx.push(a, c, b, b, c, d)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.setIndex(idx); g.computeVertexNormals()
  const mesh = new THREE.Mesh(g, mat)
  mesh.userData.distant = true
  group.add(mesh)
}
function ranges(group) {
  const rock = new THREE.MeshStandardMaterial({ color: 0x6a5446, roughness: 1, vertexColors: true })
  rock.name = 'rock'
  const far = new THREE.MeshStandardMaterial({ color: 0x7a6e6a, roughness: 1, vertexColors: true })
  far.name = 'farRange'
  // the craggy peak right of the view and its low ridge (photo, right)
  mountain(group, rock, { x: 3200, z: -8600, rx: 1700, rz: 1100, h: 620, seed: 3, peak: 1.2, crag: 0.6, NR: 90, NS: 300, freq: 9 })
  mountain(group, rock, { x: 5600, z: -9300, rx: 1500, rz: 900, h: 300, seed: 7, peak: 0.3, crag: 0.5, NR: 60, NS: 220, freq: 7 })
  // Tunupa, a broad volcano on the north shore
  mountain(group, far, { x: -2500, z: -32000, rx: 9000, rz: 7000, h: 1550, seed: 11, peak: 0.6, crag: 0.45, NR: 80, NS: 280, freq: 8 })
  // low far ranges all round (photo, left), with gaps of open horizon
  const ring = [[-60, 26000, 380], [-35, 30000, 520], [10, 40000, 450], [55, 28000, 300], [95, 34000, 600],
                [140, 30000, 420], [175, 36000, 700], [215, 27000, 380], [250, 38000, 500], [300, 31000, 350]]
  ring.forEach(([deg, R, h], k) => {
    const a = deg * Math.PI / 180
    mountain(group, far, { x: Math.sin(a) * R, z: -Math.cos(a) * R, rx: R * 0.22, rz: R * 0.08, h, seed: 20 + k, peak: 0.2, crag: 0.5, freq: 6 })
  })
}

// The far shore: a thin dark line all round where the flat ends (photos: the mirror and the sky
// meet at a crisp line of land, not in a blur). Tens of metres high, 31-37 km out, so a few
// arc-minutes tall; the water doubles it.
function shore(group) {
  const mat = new THREE.MeshStandardMaterial({ color: 0x4a4644, roughness: 1 })
  mat.name = 'shore'
  const N = 1440, pos = [], idx = []
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2
    const R = 31000 + 6000 * vnoise(a * 3, 0.5, 91)
    const h = 8 + 55 * Math.pow(vnoise(a * 40, 0.5, 92), 2) + 30 * vnoise(a * 9, 2.5, 93)
    const ca = Math.cos(a), sa = Math.sin(a)
    pos.push(ca * R, -6, sa * R, ca * (R + 400), h, sa * (R + 400), ca * (R + 2500), -6, sa * (R + 2500))
  }
  for (let i = 0; i < N; i++) {
    const a = i * 3, b = ((i + 1) % N) * 3
    idx.push(a, b, a + 1, b, b + 1, a + 1, a + 1, b + 1, a + 2, b + 1, b + 2, a + 2)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx); g.computeVertexNormals()
  const mesh = new THREE.Mesh(g, mat)
  mesh.userData.distant = true
  group.add(mesh)
}

export function buildSalt() {
  const group = new THREE.Group()
  group.name = 'salt'
  waterDisc(group)
  ranges(group)
  shore(group)
  return group
}
