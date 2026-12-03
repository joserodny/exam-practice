import type { VisualDescriptor, VisualGeometry, VisualShape } from "@/lib/types"

export function solid(
  geometry: VisualGeometry,
  x: number,
  y: number,
  rotation: [number, number, number] = [0, 0, 0],
  reflection = false,
  colorToken = "graphite",
): VisualShape {
  return {
    geometry,
    colorToken,
    position: [x, y, 0],
    rotation,
    reflection,
  }
}

export function stage(
  mode: "svg" | "three",
  shapes: VisualShape[],
): VisualDescriptor {
  return { mode, shapes }
}
