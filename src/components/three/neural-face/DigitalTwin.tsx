import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { FaceData } from "../../../utils/faceLandmarks";
import { createFaceGeometry } from "./FaceGeometry";
import TransparentHead from "./TransparentHead";

export default function DigitalTwin({
  data,
  reducedMotion,
}: {
  data: FaceData;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);

  const geometry = useMemo(
    () => createFaceGeometry(data),
    [data]
  );

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;

    const t = state.clock.elapsedTime;

    group.current.rotation.y =
      THREE.MathUtils.damp(
        group.current.rotation.y,
        state.pointer.x * 0.65 +
          Math.sin(t * 0.35) * 0.2,
        3,
        delta
      );

    group.current.rotation.x =
      THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.18,
        3,
        delta
      );

    group.current.position.y =
      0.25 + Math.sin(t * 0.7) * 0.045;
  });

  return (
    <group
      ref={group}
      position={[0, 0.25, 0]}
      rotation={[0, -0.2, 0]}
      scale={0.88}
    >
      <TransparentHead
        geometry={geometry}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
