import './App.css'
import ThreeScene from './components/ThreeScene'

export default function App() {
  return (
    <div className="app-root">
      <div className="canvas-wrap">
        <ThreeScene />
      </div>
      <div className="hud">
        <h1>React + TypeScript + Three.js</h1>
        <p>Spinning cube powered by @react-three/fiber</p>
      </div>
    </div>
  )
}
