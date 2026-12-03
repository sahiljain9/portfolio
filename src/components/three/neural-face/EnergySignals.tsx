import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { FaceData } from "../../../utils/faceLandmarks";

export default function EnergySignals({
  data,
  reducedMotion,
}: {
  data: FaceData;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Points>(null);

  const signals = useMemo(
    () => Array.from({ length: 85 }, (_, i) => ({
      edge: data.edges[
        Math.floor(Math.random() * data.edges.length)
      ],
      phase: i / 85,
      speed: 0.2 + Math.random() * 0.5,
    })),
    [data]
  );

  const positions = useMemo(() => {
    return new Float32Array(
      signals.flatMap(({ edge }) => {
        const p = data.points[edge[0]];
        return [p.x, p.y, p.z + 0.035];
      })
    );
  }, [signals, data]);

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;

    const attr =
      ref.current.geometry.getAttribute("position");

    signals.forEach((s, i) => {
      const t =
        (clock.elapsedTime * s.speed + s.phase) % 1;

      const a = data.points[s.edge[0]];
      const b = data.points[s.edge[1]];

      attr.setXYZ(
        i,
        THREE.MathUtils.lerp(a.x, b.x, t),
        THREE.MathUtils.lerp(a.y, b.y, t),
        THREE.MathUtils.lerp(a.z, b.z, t) + 0.035
      );
    });

    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#E0F7FF"
        size={0.035}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
