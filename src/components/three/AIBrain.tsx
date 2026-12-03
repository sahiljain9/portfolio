import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import BrainGeometry from "./BrainGeometry";
import NeuralConnections from "./NeuralConnections";
import NeuralSignals from "./NeuralSignals";
import BrainParticles from "./BrainParticles";

export default function AIBrain() {
  const brain = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!brain.current) return;

    const time = clock.getElapsedTime();

    brain.current.rotation.y += delta * 0.16;

    brain.current.rotation.x = THREE.MathUtils.lerp(
      brain.current.rotation.x,
      pointer.y * 0.15,
      0.04
    );

    brain.current.position.y =
      Math.sin(time * 0.9) * 0.08;
  });

  return (
    <group>
      <group ref={brain} rotation={[0.12, 0.65, -0.08]}>
        <BrainGeometry />
        <NeuralConnections />
        <NeuralSignals />
      </group>

      <BrainParticles />
    </group>
  );
}
