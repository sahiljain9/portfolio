import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import AIBrain from "./AIBrain";
import SceneLighting from "./SceneLighting";

export default function Scene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 6],
        fov: 42,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
      }}
      fallback={<div className="sculpture-fallback" />}
    >
      <Suspense fallback={null}>
        <SceneLighting />
        <AIBrain />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
        />
      </Suspense>
    </Canvas>
  );
}
