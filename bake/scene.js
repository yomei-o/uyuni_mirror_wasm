// Build the salt flat with the scene modules (scene/), with no renderer at all: the result is
// plain three.js meshes. The same code runs in the page (feeding the WASM renderer) and in
// Node (baking the GI volume).
import * as THREE from 'three'
import { buildSalt } from '../scene/salt.js'
import { buildCar } from '../scene/car.js'

// The pose everything is exported (and lit) in.
export const REST_T = 0

function seedRandom(seed) {
  let s = seed >>> 0
  Math.random = () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export async function buildWorld(step = async () => {}) {
  seedRandom(1)
  const scene = new THREE.Scene()
  scene.add(buildSalt())
  await step('salt')
  // the 4WD as in the photo: a dozen metres out, seen from its rear quarter
  scene.add(buildCar({ x: 0.5, z: -13, yaw: 2.55 }))
  await step('car')
  // wait for its texture (polled: three's loader is async in the page and in Node)
  for (let i = 0; i < 1000; i++) {
    let n = 0
    scene.traverse(o => { if (o.material?.map && !(o.material.map.image?.width > 0)) n++ })
    if (!n) break
    await new Promise(r => setTimeout(r, 30))
  }
  scene.updateMatrixWorld(true)
  const animate = () => { scene.updateMatrixWorld(true) }
  return { scene, animate }
}
