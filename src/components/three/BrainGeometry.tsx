import { useMemo } from "react";
import * as THREE from "three";

export function createBrainPoints(count: number) {
  const points: THREE.Vector3[] = [];

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = goldenAngle * i;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      const fold =
        1 +
        Math.sin(angle * 5 + y * 12) * 0.045 +
        Math.cos(z * 18 + y * 8) * 0.035;

      points.push(
        new THREE.Vector3(
          side * (0.12 + Math.abs(x) * 0.95 * fold),
          y * 1.12 * fold,
          z * 1.35 * fold
        )
      );
    }
  }

  return points;
}

export default function BrainGeometry() {
  const geometry = useMemo(() => {
    const points = createBrainPoints(650);

    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#626B78"
        size={0.027}
        transparent
        opacity={0.95}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
