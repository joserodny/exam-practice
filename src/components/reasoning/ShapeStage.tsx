"use client"

import { useEffect, useState, type ReactNode } from "react"
import type { VisualDescriptor, VisualGeometry, VisualShape } from "@/lib/types"

const fallback = {
  paper: "var(--color-background-card)",
  ink: "var(--color-text-primary)",
  brass: "var(--color-border-accent)",
}

function useDeskColors() {
  const [colors, setColors] = useState(fallback)

  useEffect(() => {
    function read() {
      const styles = getComputedStyle(document.documentElement)
      const pick = (name: keyof typeof fallback) =>
        styles.getPropertyValue(`--color-${name === "paper" ? "background-card" : name === "ink" ? "text-primary" : "border-accent"}`).trim() || fallback[name]
      setColors({
        paper: pick("paper"),
        ink: pick("ink"),
        brass: pick("brass"),
      })
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  return colors
}

function shapeName(geometry: VisualGeometry) {
  if (geometry === "sphere") return "circle"
  if (geometry === "cone") return "triangle"
  if (geometry === "cylinder") return "cylinder"
  if (geometry === "torus") return "ring"
  return "square"
}

function Mark({
  shape,
  ink,
  brass,
  paper,
}: {
  shape: VisualShape
  ink: string
  brass: string
  paper: string
}) {
  const fill = shape.colorToken === "brass" ? brass : ink
  const turn = (-shape.rotation[2] * 180) / Math.PI
  const flip = shape.reflection ? -1 : 1
  const tipped =
    Math.abs(shape.rotation[0]) > 0.4 || Math.abs(shape.rotation[1]) > 0.4

  return (
    <g transform={`scale(${flip} 1) rotate(${turn})`}>
      {shape.geometry === "sphere" ? (
        <circle r={0.4} fill={fill} />
      ) : shape.geometry === "cone" ? (
        <polygon points="0,-0.46 0.4,0.36 -0.4,0.36" fill={fill} />
      ) : shape.geometry === "cylinder" ? (
        <g>
          <rect x={-0.26} y={-0.32} width={0.52} height={0.58} fill={fill} />
          <ellipse cx={0} cy={-0.32} rx={0.26} ry={0.1} fill={fill} />
          <ellipse
            cx={0}
            cy={0.26}
            rx={0.26}
            ry={0.1}
            fill={paper}
            stroke={fill}
            strokeWidth={0.045}
          />
        </g>
      ) : shape.geometry === "torus" ? (
        <ellipse
          rx={tipped ? 0.18 : 0.38}
          ry={0.38}
          fill="none"
          stroke={fill}
          strokeWidth={0.16}
        />
      ) : (
        <rect x={-0.36} y={-0.36} width={0.72} height={0.72} fill={fill} />
      )}
    </g>
  )
}

function byReadingOrder(shapes: VisualShape[]) {
  return shapes
    .map((shape, index) => ({ shape, index }))
    .sort((a, b) => a.shape.position[0] - b.shape.position[0] || a.index - b.index)
}

function isSingleRow(shapes: VisualShape[]) {
  const ys = shapes.map((shape) => shape.position[1])
  return Math.max(...ys) - Math.min(...ys) < 0.45
}

function FigureFrame({
  label,
  brassUsed,
  children,
}: {
  label: string
  brassUsed: boolean
  children: ReactNode
}) {
  return (
    <figure className="desk-sheet overflow-hidden" role="img" aria-label={label}>
      <div className="bg-paper">{children}</div>
      {brassUsed ? (
        <figcaption className="border-t border-line px-3 py-2 text-xs text-graphite">
          Dark marks are graphite. Brown marks are brass.
        </figcaption>
      ) : null}
    </figure>
  )
}

function RowFigure({
  shapes,
  colors,
}: {
  shapes: VisualShape[]
  colors: typeof fallback
}) {
  const ordered = byReadingOrder(shapes)
  const label = ordered
    .map((item, index) => `${index + 1} ${shapeName(item.shape.geometry)}`)
    .join(", ")
  const brassUsed = shapes.some((shape) => shape.colorToken === "brass")
  const size = shapes.length === 1 ? "size-28" : "size-16"

  return (
    <FigureFrame label={label} brassUsed={brassUsed}>
      <ol className="flex flex-wrap items-end justify-center gap-6 px-4 py-6">
        {ordered.map((item, index) => (
          <li key={item.index} className="flex flex-col items-center gap-2">
            <svg viewBox="-0.62 -0.62 1.24 1.24" className={size} aria-hidden>
              <Mark shape={item.shape} {...colors} />
            </svg>
            <span className="text-xs text-graphite">{index + 1}</span>
          </li>
        ))}
      </ol>
    </FigureFrame>
  )
}

function ClusterFigure({
  shapes,
  colors,
}: {
  shapes: VisualShape[]
  colors: typeof fallback
}) {
  const xs = shapes.map((shape) => shape.position[0])
  const ys = shapes.map((shape) => shape.position[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const pad = 0.85
  const viewBox = `${minX - pad} ${-(maxY + pad)} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`
  const ordered = byReadingOrder(shapes)
  const label = ordered
    .map((item) => shapeName(item.shape.geometry))
    .join(", ")
  const brassUsed = shapes.some((shape) => shape.colorToken === "brass")

  return (
    <FigureFrame label={label} brassUsed={brassUsed}>
      <svg viewBox={viewBox} className="h-64 w-full" aria-hidden>
        {shapes.map((shape, index) => (
          <g
            key={index}
            transform={`translate(${shape.position[0]} ${-shape.position[1]})`}
          >
            <Mark shape={shape} {...colors} />
          </g>
        ))}
      </svg>
    </FigureFrame>
  )
}

export function ShapeStage({ visual }: { visual: VisualDescriptor }) {
  const colors = useDeskColors()
  if (visual.shapes.length === 0) return null
  if (isSingleRow(visual.shapes)) {
    return <RowFigure shapes={visual.shapes} colors={colors} />
  }
  return <ClusterFigure shapes={visual.shapes} colors={colors} />
}
