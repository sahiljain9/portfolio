import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function NeuralParticles({
  geometry,
  reducedMotion,
}: {
  geometry: THREE.BufferGeometry;
  reducedMotion: boolean;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);

  const data = useMemo(() => {
    const position = geometry.getAttribute("position");
    const normal = geometry.getAttribute("normal");
    const index = geometry.getIndex()!;

    const count = 14000;
    const points = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const n = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      const t =
        Math.floor(Math.random() * index.count / 3) * 3;

      const triangle = Math.min(
        t, index.count - 3
      );

      const ia = index.getX(triangle);
      const ib = index.getX(triangle + 1);
      const ic = index.getX(triangle + 2);

      a.fromBufferAttribute(position, ia);
      b.fromBufferAttribute(position, ib);
      c.fromBufferAttribute(position, ic);
      n.fromBufferAttribute(normal, ia);

      let u = Math.random();
      let v = Math.random();

      if (u + v > 1) {
        u = 1 - u;
        v = 1 - v;
      }

      a.multiplyScalar(1 - u - v)
        .addScaledVector(b, u)
        .addScaledVector(c, v)
        .addScaledVector(n, 0.015 + Math.random() * 0.025);

      points.set([a.x, a.y, a.z], i * 3);

      sizes[i] = 1.0 + Math.random() * 2.0;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { points, sizes, phases };
  }, [geometry]);

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 } }),
    []
  );

  useFrame(({ clock }) => {
    if (material.current && !reducedMotion) {
      material.current.uniforms.uTime.value =
        clock.elapsedTime;
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[data.points, 3]}
        />
        <bufferAttribute
          attach="attributes-aSize"
          args={[data.sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[data.phases, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={`
          uniform float uTime;
          attribute float aSize;
          attribute float aPhase;
          varying float glow;

          void main() {
            vec4 p = modelViewMatrix *
              vec4(position, 1.0);

            glow = 0.65 + 0.35 *
              sin(uTime * 2.0 + aPhase);

            gl_PointSize =
              aSize * (7.0 / -p.z);

            gl_Position =
              projectionMatrix * p;
          }
        `}
        fragmentShader={`
          varying float glow;

          void main() {
            float d = length(
              gl_PointCoord - vec2(0.5)
            );

            if (d > 0.5) discard;

            float alpha =
              1.0 - smoothstep(0.08, 0.5, d);

            vec3 color = mix(
              vec3(0.1, 0.6, 1.0),
              vec3(0.9, 0.98, 1.0),
              alpha
            );

            gl_FragColor =
              vec4(color, alpha * glow);
          }
        `}
      />
    </points>
  );
}
