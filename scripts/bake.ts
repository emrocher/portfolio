// Fabrique les objets 3D du décor : ouvrir /scripts/bake.html?o=<nom>, capture PNG transparente.
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const name = new URLSearchParams(location.search).get('o') ?? 'blob'
const S = 1000
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
renderer.setSize(S, S); renderer.setClearColor(0, 0)
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05
document.body.appendChild(renderer.domElement)

// Studio : grands panneaux lumineux, un bleu, un chaud
const env = new THREE.Scene()
env.background = new THREE.Color(name === 'chrome' ? '#7f92ff' : '#12163a')
if (name === 'chrome') { panel0('#ffd21f', 2.2, 16, 7, [0, -8, 1]); panel0('#10148a', 1, 5, 12, [-9, 0, 2]); panel0('#10148a', 1, 5, 12, [9, 0, 2]) }
function panel0(c: string, i: number, w: number, h: number, p: [number, number, number]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m) }
const panel = (c: string, i: number, w: number, h: number, p: [number, number, number]) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }))
  m.position.set(...p); m.lookAt(0, 0, 0); env.add(m)
}
panel('#ffffff', 14, 6, 3, [0, 7, 3]); panel('#fff1cf', 7, 3, 7, [-8, 1, 3]); panel('#7fa0ff', 8, 3, 8, [8, -1, 2])
panel('#ffffff', 4, 9, 1.2, [0, -7, 4]); panel('#ffd24a', 3, 5, 5, [-3, -4, -8]); panel('#ffffff', 10, 1.2, 4, [3.5, 3, 7])
const pm = new THREE.PMREMGenerator(renderer)
const scene = new THREE.Scene()
scene.environment = pm.fromScene(env, 0.02).texture
const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50); camera.position.z = 7.2
const key = new THREE.DirectionalLight('#ffffff', 1.4); key.position.set(-2, 5, 5); scene.add(key)

const dirs = (n: number, seed: number) => {
  let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280
  return Array.from({ length: n }, () => new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize())
}
function shape(fn: (d: THREE.Vector3) => number, detail = 90) {
  let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, detail)
  g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g, 1e-4)
  const p = g.attributes.position, d = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i).normalize(); const r = fn(d); p.setXYZ(i, d.x * r, d.y * r, d.z * r) }
  g.computeVertexNormals(); return g
}
const smin = (vals: number[], k: number) => Math.log(vals.reduce((a, v) => a + Math.exp(k * v), 0)) / k

const glossy = (color: string, o: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, ...o })
let mesh: THREE.Mesh

if (name === 'blob') {
  const ds = dirs(20, 11)
  mesh = new THREE.Mesh(shape((d) => 0.8 + 0.34 * smin(ds.map((q) => Math.exp(-d.distanceToSquared(q) / 0.16)), 7)), glossy('#1a2bff', { roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.4, sheen: 1, sheenColor: new THREE.Color('#8ea2ff'), sheenRoughness: 0.5 }))
  mesh.scale.setScalar(1.22); mesh.rotation.set(0.3, 0.5, 0)
} else if (name === 'star') {
  const n = 6, ds = Array.from({ length: n }, (_, i) => new THREE.Vector3(Math.cos((i / n) * 6.283), Math.sin((i / n) * 6.283), 0)).concat([new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)])
  mesh = new THREE.Mesh(shape((d) => 0.82 + 0.6 * smin(ds.map((q, i) => Math.exp(-d.distanceToSquared(q) / (i >= n ? 0.7 : 0.2)) * (i >= n ? 0.3 : 1)), 12)), glossy('#ffc400', { roughness: 0.2 }))
  mesh.scale.set(1.08, 1.08, 0.86); mesh.rotation.set(-0.45, 0.55, 0.25)
} else if (name === 'chrome') {
  mesh = new THREE.Mesh(new THREE.SphereGeometry(1.5, 96, 64), new THREE.MeshPhysicalMaterial({ color: '#e8ecff', metalness: 1, roughness: 0.06 }))
} else if (name === 'ball') {
  mesh = new THREE.Mesh(new THREE.SphereGeometry(1.5, 96, 64), glossy('#ffd21f', { roughness: 0.14 }))
} else if (name === 'ball-blue') {
  mesh = new THREE.Mesh(new THREE.SphereGeometry(1.5, 96, 64), glossy('#0f33ff', { roughness: 0.14 }))
} else if (name === 'ring') {
  mesh = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.46, 64, 160), glossy('#ffd21f', { roughness: 0.16 }))
  mesh.rotation.set(-0.85, 0.35, 0)
} else {
  // galet mouchetéde bleu
  const prof: THREE.Vector2[] = []
  for (let i = 0; i <= 80; i++) { const a = -Math.PI / 2 + (i / 80) * Math.PI; prof.push(new THREE.Vector2(1.08 + Math.cos(a) * 0.5, Math.sin(a) * 0.5)) }
  const g = new THREE.LatheGeometry([new THREE.Vector2(0, -0.5), ...prof, new THREE.Vector2(0, 0.5)], 128)
  mesh = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: '#ffe27a', roughness: 0.62 })); mesh.rotation.set(0.95, 0, -0.4)
}
scene.add(mesh)
renderer.render(scene, camera)
;(window as unknown as { baked: boolean }).baked = true
