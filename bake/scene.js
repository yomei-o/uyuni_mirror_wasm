// Build the salt flat with the scene modules (scene/), with no renderer at all: the result is
// plain three.js meshes. The same code runs in the page (feeding the WASM renderer) and in
// Node (baking the GI volume).
import * as THREE from 'three'
import { buildSalt } from '../scene/salt.js'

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
  scene.updateMatrixWorld(true)
  const animate = () => { scene.updateMatrixWorld(true) }
  return { scene, animate }
}
