import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import type { Group } from 'three'
import { BoxGeometry } from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
// Vite's ?url returns a resolved URL we can pass to loaders
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - types for example assets are not provided
import helvetikerUrl from 'three/examples/fonts/helvetiker_bold.typeface.json?url'

type Props = {
  color?: string
  /** center position of the symbol */
  position?: [number, number, number]
  /** scale factor of the whole symbol */
  scale?: number
}

export default function BtcSymbol({ color = '#f7931a', position = [0, 0, 0], scale = 1 }: Props) {
  const groupRef = useRef<Group | null>(null)
  const font = useLoader(FontLoader, helvetikerUrl)

  const textGeometry = useMemo(() => {
    const g = new TextGeometry('B', {
      font,
      size: 1.8,
      depth: 0.4,
      curveSegments: 8,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.03,
      bevelOffset: 0,
      bevelSegments: 3,
    })
    g.center()
    return g
  }, [font])

  useEffect(() => () => void textGeometry.dispose(), [textGeometry])

  // Compute text bounds to place bar segments only above and below the letter (not through it)
  const bounds = useMemo(() => {
    textGeometry.computeBoundingBox()
    const bb = textGeometry.boundingBox!
    const height = bb.max.y - bb.min.y
    const zDepth = bb.max.z - bb.min.z
    return { topY: bb.max.y, bottomY: bb.min.y, height, zDepth }
  }, [textGeometry])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.5
  // Keep upright to avoid perspective causing unequal perceived bar lengths
  groupRef.current.rotation.x = 0
  })

  // Bars that mimic the ₿ mark: only render segments above and below the letter
  const barDepth = bounds.zDepth - 0.05 // exactly match letter depth
  const barWidth = 0.16
  const barX = 0.3
  // How far bars extend beyond the letter on top/bottom (equal for top & bottom)
  const extend = 0.4
  // Small overlap into the letter so there’s no visible gap against beveled edges
  const stick = 0.06
  const segLen = extend + stick
  // Centers adjusted so each segment overlaps the letter by `stick`
  const topCenterY = bounds.topY + (extend - stick) / 2
  const bottomCenterY = bounds.bottomY - (extend - stick) / 2
  // Shared geometry ensures segments are pixel-identical in size
  const barGeom = useMemo(() => new BoxGeometry(barWidth, segLen, barDepth), [barWidth, segLen, barDepth])
  useEffect(() => () => void barGeom.dispose(), [barGeom])
  // Place bars centered in Z just like the text; use polygonOffset to avoid z-fighting
  const barZ = 0

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Letter B */}
      <mesh castShadow receiveShadow geometry={textGeometry}>
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Left bar: top and bottom segments only */}
      <mesh position={[-barX, topCenterY, barZ]} castShadow receiveShadow geometry={barGeom}>
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
      </mesh>
      <mesh position={[-barX, bottomCenterY, barZ]} castShadow receiveShadow geometry={barGeom}>
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
      </mesh>
      {/* Right bar: top and bottom segments only */}
      <mesh position={[barX, topCenterY, barZ]} castShadow receiveShadow geometry={barGeom}>
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
      </mesh>
      <mesh position={[barX, bottomCenterY, barZ]} castShadow receiveShadow geometry={barGeom}>
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
      </mesh>
    </group>
  )
}
