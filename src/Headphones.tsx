import { useRef } from 'react'
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber'
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { variants } from './product'

type Props = { color: number; exploded?: boolean; onPart?: (part: string) => void; studio?: boolean; compact?: boolean }

function Assembly({ color, exploded = false, onPart }: Props) {
  const group = useRef<THREE.Group>(null)
  const shell = variants[color]
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += Math.min(delta, .05) * .09
  })
  const metal = { color: shell.color, metalness: .78, roughness: .28 }
  const darkMetal = { color: shell.dark, metalness: .55, roughness: .38 }
  const soft = { color: color === 1 ? '#131416' : '#aeb0ae', roughness: .9 }
  const select = (name: string) => (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onPart?.(name) }
  return <group ref={group} rotation={[.08, -.28, 0]}>
    <mesh position={[0, .75, 0]} onClick={select('Headband')}>
      <torusGeometry args={[1.17, .105, 20, 96, Math.PI]} /><meshStandardMaterial {...metal} side={THREE.DoubleSide}/>
    </mesh>
    <mesh position={[0, .75, .035]} scale={[.92, .94, 1]} onClick={select('Headband cushion')}>
      <torusGeometry args={[1.17, .075, 16, 80, Math.PI]} /><meshStandardMaterial {...soft} side={THREE.DoubleSide}/>
    </mesh>
    {[-1, 1].map((side) => <group key={side} position={[side * (1.12 + (exploded ? .21 : 0)), -.45, 0]}>
      <mesh position={[side * .02, .72, 0]} rotation={[0, 0, side * -.11]} onClick={select('Precision hinge')}><cylinderGeometry args={[.085, .085, .9, 20]}/><meshStandardMaterial {...darkMetal}/></mesh>
      <mesh position={[0, .23, 0]} rotation={[0, 0, Math.PI / 2]} onClick={select('Precision hinge')}><cylinderGeometry args={[.12, .12, .3, 24]}/><meshStandardMaterial {...metal}/></mesh>
      <group position={[side * (exploded ? .18 : 0), 0, 0]} onClick={select('Aluminium housing')}>
        <RoundedBox args={[.38, 1.17, .98]} radius={.18} smoothness={6}><meshStandardMaterial {...metal}/></RoundedBox>
        <mesh position={[side * .202, 0, 0]} rotation={[0, Math.PI / 2, 0]}><cylinderGeometry args={[.43, .43, .023, 48]}/><meshStandardMaterial {...darkMetal}/></mesh>
        <mesh position={[side * .218, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.31, .008, 8, 64]}/><meshStandardMaterial color="#f5f4f0" metalness={.7} roughness={.35}/></mesh>
        <mesh position={[side * .225, -.32, .12]}><boxGeometry args={[.025, .035, .17]}/><meshStandardMaterial color="#2d3031"/></mesh>
      </group>
      <group position={[side * (exploded ? -.27 : -.18), 0, 0]} onClick={select('Magnetic ear cushion')}>
        <mesh rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.42, .105, 20, 48]}/><meshStandardMaterial {...soft}/></mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[.32, 48]}/><meshStandardMaterial color="#363a3a" roughness={.95} side={THREE.DoubleSide}/></mesh>
      </group>
      {exploded && <group position={[side * -.58, 0, 0]} onClick={select('40 mm dynamic driver')}>
        <mesh rotation={[0, Math.PI / 2, 0]}><cylinderGeometry args={[.28, .28, .065, 48]}/><meshStandardMaterial color="#cd9e64" metalness={.7} roughness={.36}/></mesh>
        <mesh position={[side * -.08, 0, 0]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[.23, .025, 12, 48]}/><meshStandardMaterial color="#232526" metalness={.5}/></mesh>
      </group>}
    </group>)}
  </group>
}

export default function Headphones({ color, exploded, onPart, studio = false, compact = false }: Props) {
  return <div className="scene" role="img" aria-label={`Interactive 3D model of F01 headphones in ${variants[color].name}. Drag to rotate, scroll to zoom.`}>
    <Canvas dpr={[1, 1.7]} camera={{ position: [3.5, 1.65, compact ? 5.5 : 5], fov: 39 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={studio ? 1.45 : 1.1}/><directionalLight position={[3, 6, 5]} intensity={studio ? 3.1 : 2.5}/><directionalLight position={[-4, 2, -4]} intensity={2} color="#b7c8d5"/>
      <Assembly color={color} exploded={exploded} onPart={onPart}/>
      <ContactShadows position={[0, -1.55, 0]} opacity={.26} scale={5} blur={2.6} far={3}/>
      <OrbitControls enablePan={false} minDistance={3.4} maxDistance={8} minPolarAngle={.45} maxPolarAngle={2.5}/>
    </Canvas>
  </div>
}
