import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function NeuralOrbit({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion) return;

    const t = state.clock.elapsedTime;

    if (outer.current) {
      outer.current.rotation.z = t * 0.12;
      outer.current.rotation.y =
        Math.sin(t * 0.3) * 0.2;
    }

    if (inner.current) {
      inner.current.rotation.z = -t * 0.16;
    }
  });

  return (
    <>
      <group ref={outer} position={[0, 0, -0.5]}>
        <mesh rotation={[0.2, 0.35, 0]}>
          <torusGeometry args={[2.05, 0.009, 8, 160]} />
          <meshBasicMaterial
            color="#8396AF"
            transparent
            opacity={0.65}
          />
        </mesh>

        {Array.from({ length: 16 }, (_, i) => {
          const angle = i * Math.PI * 2 / 16;

          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * 2.05,
                Math.sin(angle) * 2.05,
                0,
              ]}
            >
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshBasicMaterial color="#526F95" />
            </mesh>
          );
        })}
      </group>

      <group ref={inner} position={[0, 0, -0.6]}>
        <mesh rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[1.82, 0.006, 8, 160]} />
          <meshBasicMaterial
            color="#AAB9CD"
            transparent
            opacity={0.55}
          />
        </mesh>
      </group>
    </>
  );
}
