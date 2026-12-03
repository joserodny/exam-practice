"use client"

import { Canvas } from "@react-three/fiber"
import { DoubleSide } from "three"
import type { VisualGeometry, VisualShape } from "@/lib/types"

function geometry(kind: VisualGeometry) {
  if (kind === "box") return <boxGeometry args={[0.82, 0.82, 0.82]} />
  if (kind === "sphere") return <sphereGeometry args={[0.48, 28, 28]} />
  if (kind === "cone") return <coneGeometry args={[0.42, 1, 28]} />
  if (kind === "cylinder") return <cylinderGeometry args={[0.38, 0.38, 1, 28]} />
  return <torusGeometry args={[0.38, 0.14, 16, 36]} />
}

function Solid({
  shape,
  graphite,
  brass,
}: {
  shape: VisualShape
  graphite: string
  brass: string
}) {
  const color = shape.colorToken === "brass" ? brass : graphite
  return (
    <group position={shape.position} scale={[shape.reflection ? -1 : 1, 1, 1]}>
      <group rotation={shape.rotation}>
        <mesh>
          {geometry(shape.geometry)}
          <meshStandardMaterial
            color={color}
            roughness={shape.colorToken === "brass" ? 0.42 : 0.72}
            metalness={shape.colorToken === "brass" ? 0.38 : 0.04}
            side={DoubleSide}
          />
        </mesh>
      </group>
    </group>
  )
}

export function ShapeCanvas({
  shapes,
  paper,
  graphite,
  brass,
}: {
  shapes: VisualShape[]
  paper: string
  graphite: string
  brass: string
}) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 8], zoom: 52, near: 0.1, far: 40 }}
      dpr={[1, 2]}
      className="h-72 w-full"
    >
      <color attach="background" args={[paper]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 6]} intensity={0.75} />
      {shapes.map((shape, index) => (
        <Solid key={index} shape={shape} graphite={graphite} brass={brass} />
      ))}
    </Canvas>
  )
}
