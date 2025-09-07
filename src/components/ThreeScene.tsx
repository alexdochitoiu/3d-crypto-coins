import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import BtcSymbol from "./BtcSymbol";

// (Removed SpinningBox; now rendering a BTC symbol)

export default function ThreeScene() {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      camera={{ position: [3, 1, 6], fov: 50, near: 0.1, far: 100 }}
      shadows
    >
      {/* Background color */}
      <color attach="background" args={["#202025"]} />
      {/* Lights */}
      {/* soft ambient sky/ground tint */}
      <hemisphereLight args={[0xbfd4ff, 0x202020, 0.4]} />
      {/* key light (warm) */}
      <directionalLight
        position={[6, 8, 5]}
        intensity={1.4}
        color={0xffe0b0}
        castShadow
      />
      {/* fill light (cool) */}
      <directionalLight
        position={[-6, 6, 3]}
        intensity={0.6}
        color={0xaad3ff}
      />
      {/* rim light (behind) */}
      <directionalLight
        position={[0, 2, -6]}
        intensity={0.7}
        color={0xffffff}
      />
      {/* Objects */}
      <BtcSymbol position={[0, 0, 0]} scale={1.1} />
      {/* Camera controls: rotate (drag), zoom (wheel/pinch), pan (right-drag) */}
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        enablePan
        panSpeed={0.8}
        enableZoom
        zoomSpeed={0.8}
        minDistance={2}
        maxDistance={12}
        maxPolarAngle={Math.PI * 0.9}
        target={[0, 0, 0]}
      />
      {/* Ground */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.6, 0]}
        receiveShadow
      >
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a2f3a" roughness={0.9} metalness={0.1} />
      </mesh>
    </Canvas>
  );
}
