import { useMemo } from "react";
import * as THREE from "three";
import { createBrainPoints } from "./BrainGeometry";

export default function NeuralConnections() {
  const geometry = useMemo(() => {
    const points = createBrainPoints(650);
    const positions: number[] = [];

    for (let i = 0; i < points.length; i++) {
      let connections = 0;

      for (let j = i + 1; j < points.length; j++) {
        const distance = points[i].distanceTo(points[j]);

        if (distance < 0.23 && distance > 0.035) {
          positions.push(
            ...points[i].toArray(),
            ...points[j].toArray()
          );

          connections++;

          if (connections >= 5) break;
        }
      }
    }

    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    return result;
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color="#64748B"
        transparent
        opacity={0.42}
        blending={THREE.NormalBlending}
        depthWrite={false}
      />
    </lineSegments>
  );
}
