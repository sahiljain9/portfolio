import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createBrainPoints } from "./BrainGeometry";

export default function NeuralSignals() {
  const signals = useRef<THREE.Points>(null);

  const points = useMemo(
    () => createBrainPoints(650),
    []
  );

  const geometry = useMemo(() => {
    const result = new THREE.BufferGeometry();

    result.setAttribute(
      "position",
      new THREE.BufferAttribute(
        new Float32Array(60 * 3),
        3
      )
    );

    return result;
  }, []);

  const paths = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => {
      const start = points[(i * 19) % points.length];

      const end = points.find(
        (point) =>
          point.distanceTo(start) > 0.08 &&
          point.distanceTo(start) < 0.3
      ) ?? start;

      return { start, end };
    });
  }, [points]);

  useFrame(({ clock }) => {
    if (!signals.current) return;

    const time = clock.getElapsedTime();
    const attribute = geometry.attributes.position;

    for (let i = 0; i < paths.length; i++) {
      const { start, end } = paths[i];
      const progress = (time * 0.8 + i * 0.17) % 1;

      attribute.setXYZ(
        i,
        THREE.MathUtils.lerp(start.x, end.x, progress),
        THREE.MathUtils.lerp(start.y, end.y, progress),
        THREE.MathUtils.lerp(start.z, end.z, progress)
      );
    }

    attribute.needsUpdate = true;
  });

  return (
    <points
      ref={signals}
      geometry={geometry}
      frustumCulled={false}
    >
      <pointsMaterial
        color="#334155"
        size={0.055}
        transparent
        opacity={1}
        blending={THREE.NormalBlending}
        depthWrite={false}
      />
    </points>
  );
}
