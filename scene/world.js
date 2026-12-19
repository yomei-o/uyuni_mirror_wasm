// Shared layout of the Salar de Uyuni scene (rainy season: a few centimetres of still water
// over the salt crust, the sky mirrored to the horizon). Units are metres, +Y is up.
// The walker starts at the origin looking toward -Z; the far shore and Tunupa volcano lie
// tens of kilometres away to the north (-Z).
import * as THREE from 'three'

export const WATER_Y = 0.02          // still water surface (2 cm over the salt)
export const SALT_Y = 0.0            // salt crust
export const WALK_RADIUS = 400       // how far the walker may wander from the start

// Midday sun high in the north-west (southern hemisphere: the sun is to the north).
export const SUN_DIR = new THREE.Vector3(-0.35, 0.78, -0.52).normalize()
export const SUN_COLOR = new THREE.Color(1.0, 0.97, 0.92)
export const SUN_INTENSITY = 9.0

export function groundHeight() { return WATER_Y }
export function walkable(x, z) { return Math.hypot(x, z) < WALK_RADIUS }

// Named viewpoints. yaw 0 looks toward -Z.
export const VIEWS = {
  start: { x: 0, z: 0, yaw: 0, pitch: -0.05, hfov: 70 },
  down:  { x: 0, z: 0, yaw: 0.6, pitch: -0.45, hfov: 70 },
}
