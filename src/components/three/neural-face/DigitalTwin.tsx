import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { FaceData } from "../../../utils/faceLandmarks";
import { createFaceGeometry } from "./FaceGeometry";

import MetallicFace from "./MetallicFace";
import NeuralParticles from "./NeuralParticles";
import NeuralConnections from "./NeuralConnections";
import EnergySignals from "./EnergySignals";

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
        state.pointer.x * 0.42 +
          Math.sin(t * 0.4) * 0.1,
        4,
        delta
      );

    group.current.rotation.x =
      THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.15,
        4,
        delta
      );

    group.current.position.y =
      Math.sin(t * 0.8) * 0.035;
  });

  return (
    <>
      <ambientLight intensity={1.6} />

      <directionalLight
        position={[3, 4, 5]}
        intensity={4}
        color="#FFFFFF"
      />

      <directionalLight
        position={[-3, 1, 3]}
        intensity={3}
        color="#6BB6FF"
      />

      <pointLight
        position={[0, 2, -2]}
        intensity={15}
        color="#80C7FF"
      />

      <group ref={group}>
        <MetallicFace geometry={geometry} />

        <NeuralParticles
          geometry={geometry}
          reducedMotion={reducedMotion}
        />

        <NeuralConnections data={data} />

        <EnergySignals
          data={data}
          reducedMotion={reducedMotion}
        />
      </group>

      <mesh position={[0, 0, -0.8]}>
        <torusGeometry args={[2, 0.008, 8, 160]} />
        <meshBasicMaterial
          color="#8BA9CB"
          transparent
          opacity={0.45}
        />
      </mesh>

      <mesh
        position={[0, 0, -0.9]}
        rotation={[0.2, 0.3, 0]}
      >
        <torusGeometry args={[2.15, 0.005, 8, 160]} />
        <meshBasicMaterial
          color="#B5C9DF"
          transparent
          opacity={0.35}
        />
      </mesh>
    </>
  );
}
