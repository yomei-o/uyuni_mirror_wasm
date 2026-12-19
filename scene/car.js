// The white Land Cruiser parked on the flat, as in the photo (the model is Renafox's
// "Toyota Land Cruiser", CC BY-NC 4.0, see scene/models/landcruiser.js).
import * as THREE from 'three'
import { PARTS, DATA } from './models/landcruiser.js'
import { WATER_Y } from './world.js'

function decode() {
  const bin = typeof atob === 'function'
    ? Uint8Array.from(atob(DATA), c => c.charCodeAt(0))
    : new Uint8Array(Buffer.from(DATA, 'base64'))
  const out = []
  let o = 0
  for (const p of PARTS) {
    const pos = new Int16Array(bin.buffer.slice(o, o + p.nv * 6)); o += p.nv * 6
    const uv = new Uint16Array(bin.buffer.slice(o, o + p.nv * 4)); o += p.nv * 4
    const idx = new Uint16Array(bin.buffer.slice(o, o + p.ni * 2)); o += p.ni * 2
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from(pos, v => v / 1000), 3))
    // glTF uvs start at the top of the image; three.js textures are flipped (flipY)
    g.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from(uv, (v, i) => i % 2 ? 1 - v / 65535 : v / 65535), 2))
    g.setIndex(Array.from(idx))
    g.computeVertexNormals()
    out.push({ name: p.name, g })
  }
  return out
}

export function buildCar({ x, z, yaw }) {
  const tex = new THREE.TextureLoader().load('assets/landcruiser.jpg')
  tex.colorSpace = THREE.SRGBColorSpace
  const body = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, side: THREE.DoubleSide, name: 'landcruiser' })
  const group = new THREE.Group()
  group.name = 'landcruiser'
  for (const { name, g } of decode()) group.add(new THREE.Mesh(g, name === 'Material_48' ? body : body))
  group.position.set(x, WATER_Y - 0.03, z)
  group.rotation.y = yaw
  return group
}
