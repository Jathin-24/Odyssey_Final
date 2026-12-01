'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const SHIP_MODEL = 'https://cdn.3dassets.dev/assets/18729/v1/model.glb'

function Water({ phase }) {
  const mesh = useRef()
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPhase: { value: phase }, uDeep: { value: new THREE.Color('#03182d') }, uSurface: { value: new THREE.Color('#087e9a') }, uSun: { value: new THREE.Color('#f6a86c') } },
    vertexShader: `uniform float uTime; varying vec3 vWorld; varying float vWave; void main(){ vec3 p=position; float w=sin(p.x*0.62+uTime*0.75)*0.18+cos(p.y*0.47-uTime*0.48)*0.14+sin((p.x+p.y)*0.27+uTime*0.35)*0.13; p.z += w; vWave=w; vec4 world=modelMatrix*vec4(p,1.0); vWorld=world.xyz; gl_Position=projectionMatrix*viewMatrix*world; }`,
    fragmentShader: `uniform float uTime; uniform float uPhase; uniform vec3 uDeep; uniform vec3 uSurface; uniform vec3 uSun; varying vec3 vWorld; varying float vWave; void main(){ float bands=0.5+0.5*sin(vWorld.x*1.8+vWorld.y*0.9+uTime*0.8+vWave*4.0); vec3 c=mix(uDeep,uSurface,0.42+bands*0.28); c=mix(c,uSun, smoothstep(0.58,1.0,bands)*uPhase*0.42); float depth=smoothstep(-5.0,4.0,vWorld.y); c=mix(c,uDeep, (1.0-uPhase)*0.12); gl_FragColor=vec4(c,1.0); }`,
    side: THREE.DoubleSide
  }), [])
  useFrame(({ clock }) => { if (mesh.current) { material.uniforms.uTime.value = clock.elapsedTime; material.uniforms.uPhase.value = phase } })
  useEffect(() => () => material.dispose(), [material])
  return <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -4]} material={material}><planeGeometry args={[100, 100, 140, 140]} /></mesh>
}

function ProceduralShip({ groupRef }) {
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6c3529', roughness: 0.58, metalness: 0.05 }), [])
  const trim = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d6a56b', roughness: 0.5 }), [])
  const sail = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f0e5ca', roughness: 0.88, side: THREE.DoubleSide }), [])
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2d2630', roughness: 0.7 }), [])
  return <group ref={groupRef} position={[0, 0.25, 0]} rotation={[0, Math.PI / 2, 0]}>
    {/* layered hull and deck */}
    <mesh material={wood} position={[0, 0, 0]} scale={[1.8, 0.45, 4.2]}><sphereGeometry args={[1, 32, 20]} /></mesh>
    <mesh material={trim} position={[0, 0.15, 0]} scale={[1.72, 0.16, 3.7]}><sphereGeometry args={[1, 32, 16]} /></mesh>
    <mesh material={wood} position={[0, 0.24, 0.15]} scale={[1.35, 0.13, 3.45]}><boxGeometry args={[1, 1, 1]} /></mesh>
    {Array.from({ length: 12 }, (_, i) => <mesh key={i} material={trim} position={[0, 0.32, -1.55 + i * 0.29]} scale={[2.15 - Math.abs(i - 5.5) * 0.08, 0.035, 0.025]}><boxGeometry args={[1, 1, 1]} /></mesh>)}
    {/* three masts, booms, canvas sails and rigging */}
    {[-1.15, 0.05, 1.1].map((z, i) => <group key={z} position={[0, 0.35, z]}>
      <mesh material={trim} position={[0, 1.55 - i * 0.16, 0]}><cylinderGeometry args={[0.055, 0.075, 3.15 - i * 0.3, 10]} /></mesh>
      <mesh material={dark} position={[0, 2.6 - i * 0.15, 0]}><cylinderGeometry args={[0.018, 0.018, 1.9 - i * 0.18, 6]} /></mesh>
      <mesh material={trim} position={[0, 1.7 - i * 0.13, 0.02]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 1.8 - i * 0.15, 8]} /></mesh>
      <mesh material={sail} position={[0, 1.55 - i * 0.12, -0.08]}><planeGeometry args={[1.25 - i * 0.13, 1.65 - i * 0.14, 8, 8]} /></mesh>
      <mesh material={sail} position={[0, 2.35 - i * 0.15, -0.1]}><planeGeometry args={[0.8 - i * 0.1, 0.85 - i * 0.1, 6, 6]} /></mesh>
      <mesh material={dark} position={[0, 3.28 - i * 0.3, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.11, 0.4, 3]} /></mesh>
    </group>)}
    {/* bowsprit, ropes, railings */}
    <mesh material={trim} position={[0, 0.32, 2.35]} rotation={[-0.2, 0, 0]}><cylinderGeometry args={[0.045, 0.065, 1.65, 8]} /></mesh>
    {[-0.65, 0.65].map(x => <group key={x}><mesh material={trim} position={[x, 0.56, 0.2]}><cylinderGeometry args={[0.025, 0.025, 0.55, 6]} /></mesh><mesh material={trim} position={[x, 0.78, 0.2]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.02, 0.02, 1.3, 6]} /></mesh></group>)}
    {/* crew appear as the voyage advances */}
    {Array.from({ length: 5 }, (_, i) => <group key={i} position={[(i % 2 ? 0.43 : -0.43), 0.38, -1.35 + i * 0.62]}><mesh position={[0, 0.23, 0]}><capsuleGeometry args={[0.07, 0.2, 3, 6]} /><meshStandardMaterial color={['#e8b57e', '#9ac9c9', '#f1d8ad', '#b4c8ec', '#d9a9a2'][i]} roughness={0.8} /></mesh><mesh position={[0, 0.42, 0]}><sphereGeometry args={[0.075, 10, 8]} /><meshStandardMaterial color="#c78c65" roughness={0.8} /></mesh></group>)}
  </group>
}

function SailingShip({ progress, underwater }) {
  const group = useRef()
  const [model, setModel] = useState(null)
  const [modelState, setModelState] = useState('loading')
  useEffect(() => {
    let alive = true
    const loader = new GLTFLoader()
    loader.load(SHIP_MODEL, gltf => {
      if (!alive) return
      const root = gltf.scene
      const box = new THREE.Box3().setFromObject(root)
      const size = box.getSize(new THREE.Vector3())
      const center = box.getCenter(new THREE.Vector3())
      const max = Math.max(size.x, size.y, size.z) || 1
      root.scale.setScalar(5.2 / max)
      root.position.set(-center.x * root.scale.x, -box.min.y * root.scale.y + 0.2, -center.z * root.scale.z)
      root.rotation.y = Math.PI / 2
      root.traverse(obj => { if (obj.isMesh) { obj.castShadow = true; obj.receiveShadow = true; if (obj.material) { obj.material.side = THREE.DoubleSide } } })
      setModel(root); setModelState('loaded')
    }, undefined, () => { if (alive) setModelState('fallback') })
    const timeout = setTimeout(() => { if (alive) setModelState(v => v === 'loading' ? 'fallback' : v) }, 6500)
    return () => { alive = false; clearTimeout(timeout) }
  }, [])
  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.elapsedTime
    group.current.position.x = 1.35 + Math.sin(progress * Math.PI * 1.8) * 0.65 + (progress - 0.5) * 0.9
    group.current.position.y = 0.22 + Math.sin(t * 1.1) * 0.09 + (underwater ? -0.1 : 0)
    group.current.rotation.z = Math.sin(t * 0.65) * 0.035 + Math.sin(progress * Math.PI) * 0.045
    group.current.rotation.x = Math.sin(t * 0.45) * 0.018
    group.current.rotation.y = -0.22 + progress * 0.42 + Math.sin(t * 0.3) * 0.03
    group.current.scale.setScalar(1 + Math.sin(progress * Math.PI) * 0.08)
  })
  return <group ref={group} position={[0, 0.2, 0]}>{model && modelState === 'loaded' ? <primitive object={model} /> : <ProceduralShip />}</group>
}

function CrewBoats({ progress }) {
  const group = useRef()
  useFrame(({ clock }) => { if (group.current) group.current.children.forEach((child, i) => { child.visible = progress > 0.13 + i * 0.13; child.position.y = -0.04 + Math.sin(clock.elapsedTime * 1.4 + i) * 0.04 }) })
  return <group ref={group}>{Array.from({ length: 4 }, (_, i) => <group key={i} position={[-3.5 + i * 0.62, -0.2, 1.2 + (i % 2) * 0.35]}><mesh scale={[0.24, 0.09, 0.42]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#bb7c4f" roughness={0.8} /></mesh><mesh position={[0, 0.36, 0]}><capsuleGeometry args={[0.055, 0.17, 3, 5]} /><meshStandardMaterial color={['#f0c36e', '#d9e8e5', '#e79b8c', '#a8d5e4'][i]} /></mesh><mesh position={[0, 0.49, 0]}><sphereGeometry args={[0.06, 8, 8]} /><meshStandardMaterial color="#e3b38b" /></mesh></group>)}</group>
}

function SeaLife({ progress }) {
  const fish = useRef()
  useFrame(({ clock }) => { if (fish.current) { fish.current.position.x = Math.sin(clock.elapsedTime * 0.22) * 4.3; fish.current.position.y = -1.2 + Math.sin(clock.elapsedTime * 0.55) * 0.3; fish.current.visible = progress > 0.42 && progress < 0.78 } })
  return <>
    <group ref={fish} position={[0, -1.2, -0.6]} rotation={[0, 0, 0.08]}><mesh scale={[0.62, 0.24, 0.22]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#4dc7d1" emissive="#075c76" emissiveIntensity={0.6} /></mesh><mesh position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.27, 0.45, 3]} /><meshStandardMaterial color="#4dc7d1" /></mesh><mesh position={[-0.27, 0.05, 0.18]}><sphereGeometry args={[0.035, 6, 6]} /><meshBasicMaterial color="#e9fbff" /></mesh></group>
    {Array.from({ length: 24 }, (_, i) => <Bubble key={i} index={i} progress={progress} />)}
  </>
}
function Bubble({ index, progress }) {
  const ref = useRef()
  const speed = 0.15 + (index % 5) * 0.07
  useFrame(({ clock }) => { if (ref.current) { ref.current.position.y = -3.4 + ((clock.elapsedTime * speed + index * 0.41) % 4.7); ref.current.position.x = Math.sin(clock.elapsedTime * 0.6 + index) * 3.5 + Math.cos(index * 2) * 1.8; ref.current.visible = progress > 0.37 && progress < 0.82 } })
  return <mesh ref={ref} position={[0, -2, -1]}><sphereGeometry args={[0.025 + (index % 4) * 0.009, 8, 6]} /><meshBasicMaterial color="#a9f4ff" transparent opacity={0.6} /></mesh>
}

function World({ progress }) {
  const { scene } = useThree()
  const phase = Math.max(0, Math.min(1, (progress - 0.68) / 0.32))
  const underwater = progress > 0.38 && progress < 0.78
  useEffect(() => { scene.fog = new THREE.FogExp2(underwater ? '#05263f' : '#071d35', underwater ? 0.055 : 0.022); return () => { scene.fog = null } }, [scene, underwater])
  return <>
    <color attach="background" args={[underwater ? '#04223a' : phase > 0.15 ? '#f1a878' : '#071a31']} />
    <ambientLight intensity={underwater ? 0.48 : 0.72} color={underwater ? '#5fb9e8' : '#c7e5ff'} />
    <directionalLight position={[-4, 8, 4]} intensity={phase > 0.1 ? 2.5 : 1.7} color={phase > 0.1 ? '#ffcf96' : '#d4e8ff'} castShadow />
    <pointLight position={[0, 3, -6]} intensity={underwater ? 1.3 : 2.1} color={underwater ? '#1da8e2' : '#ffb777'} distance={20} />
    <Water phase={phase} />
    <SailingShip progress={progress} underwater={underwater} />
    <CrewBoats progress={progress} />
    <SeaLife progress={progress} />
    {/* sunrise orb and its reflection appear during the final chapter */}
    <group position={[0, 1.9 + phase * 1.6, -8]}><mesh><sphereGeometry args={[0.82 + phase * 0.22, 32, 24]} /><meshBasicMaterial color={phase > 0.35 ? '#fff0bc' : '#e98b78'} /></mesh><pointLight intensity={phase * 3} distance={20} color="#ffb778" /></group>
    {Array.from({ length: 30 }, (_, i) => <mesh key={i} position={[(i % 10 - 4.5) * 1.15, -2.4 - (i % 3) * 0.3, -2.5 - Math.floor(i / 10) * 2]} visible={underwater}><sphereGeometry args={[0.018 + (i % 3) * 0.01, 6, 6]} /><meshBasicMaterial color="#8beaff" transparent opacity={0.45} /></mesh>)}
  </>
}

const chapters = [
  { number: '01', title: 'Leave the shore', label: 'THE CALL TO ADVENTURE', text: 'A question becomes a direction. The sails catch the wind and the familiar coastline slips away.', hint: 'SCROLL TO SET SAIL' },
  { number: '02', title: 'Find your crew', label: 'PEOPLE BEFORE PRODUCT', text: 'New minds join the deck. Different strengths, one shared destination — no founder builds alone.', hint: 'YOUR CREW IS GROWING' },
  { number: '03', title: 'Explore the deep', label: 'DISCOVER WHAT IS HIDDEN', text: 'Drop beneath the surface. Look beyond assumptions, find the real problem, and test what the current reveals.', hint: 'DESCENDING BELOW THE SURFACE' },
  { number: '04', title: 'Weather the storm', label: 'THE FOUNDER’S TRIAL', text: 'The waters turn. Make a hard call, adapt to changing conditions, and keep the venture moving.', hint: 'HOLD YOUR COURSE' },
  { number: '05', title: 'Beyond the horizon', label: 'PITCH · PROVE · ARRIVE', text: 'The sky opens. Bring your idea into the light, defend the journey, and meet the possibility waiting ahead.', hint: 'A NEW DAY BEGINS' },
]

export default function OceanVoyage() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const section = document.getElementById('expedition')
    if (!section) return
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const total = Math.max(1, section.offsetHeight - window.innerHeight)
        const p = Math.max(0, Math.min(1, -rect.top / total))
        setProgress(p)
        const idx = Math.min(4, Math.floor(p * 5))
        section.dataset.chapter = String(idx)
      })
    }
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  const chapterIndex = Math.min(4, Math.floor(progress * 5))
  const chapter = chapters[chapterIndex]
  return <section className="three-voyage" id="expedition" aria-label="Interactive 3D ocean expedition">
    <div className="three-voyage-sticky">
      <div className="three-canvas-wrap"><Canvas shadows dpr={[1, 1.7]} camera={{ position: [0, 3.1, 9.6], fov: 42 }} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}><Suspense fallback={null}><World progress={progress} /></Suspense></Canvas></div>
      <div className="voyage-vignette" />
      <div className="voyage-topline"><span><i /> ODYSSEY / LIVE EXPEDITION</span><span>CHAPTER {chapter.number} — 05</span></div>
      <div className="voyage-depth">{progress > 0.38 && progress < 0.78 ? 'DEPTH // 1,200 M' : progress > 0.8 ? 'HORIZON // OPEN' : 'COORDINATES // UNKNOWN'}</div>
      <div className="voyage-story" key={chapter.number}>
        <div className="voyage-story-kicker"><span>{chapter.number}</span> / {chapter.label}</div>
        <h2>{chapter.title}<span>.</span></h2>
        <p>{chapter.text}</p>
        <div className="voyage-story-hint"><span className="voyage-scroll-dot" /> {chapter.hint}</div>
      </div>
      <div className="voyage-progress"><span style={{ width: `${progress * 100}%` }} /></div>
      <div className="voyage-chapter-dots">{chapters.map((c, i) => <div className={i === chapterIndex ? 'active' : ''} key={c.number}><span>{c.number}</span><i /></div>)}</div>
      <div className="voyage-footer-label"><span>AN E-CELL EXPERIENCE</span><span>THINK BEYOND WHAT EXISTS ↗</span></div>
      <div className={`sunrise-flare ${progress > 0.82 ? 'is-visible' : ''}`} />
    </div>
    <div className="three-voyage-scroll" aria-hidden="true">{chapters.map(c => <div key={c.number} />)}</div>
  </section>
}
