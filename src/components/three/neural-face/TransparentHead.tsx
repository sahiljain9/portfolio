import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function TransparentHead({
  geometry,
  reducedMotion,
}: {
  geometry: THREE.BufferGeometry;
  reducedMotion: boolean;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);

  const particles = useMemo(() => {
    const positions: number[] = [];
    const sizes: number[] = [];
    const phases: number[] = [];
    const strengths: number[] = [];

    function add(
      x: number,
      y: number,
      z: number,
      strength = 1
    ) {
      positions.push(x, y, z);
      sizes.push(1.0 + Math.random() * 2.4);
      phases.push(Math.random() * Math.PI * 2);
      strengths.push(strength);
    }

    const vertices = geometry.getAttribute("position");
    const index = geometry.getIndex()!;

    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();

    // Original facial geometry.
    for (let i = 0; i < 16000; i++) {
      const t =
        Math.floor(Math.random() * (index.count / 3)) * 3;

      a.fromBufferAttribute(vertices, index.getX(t));
      b.fromBufferAttribute(vertices, index.getX(t + 1));
      c.fromBufferAttribute(vertices, index.getX(t + 2));

      let u = Math.random();
      let v = Math.random();

      if (u + v > 1) {
        u = 1 - u;
        v = 1 - v;
      }

      a.multiplyScalar(1 - u - v)
        .addScaledVector(b, u)
        .addScaledVector(c, v);

      add(
        a.x + (Math.random() - 0.5) * 0.025,
        a.y + (Math.random() - 0.5) * 0.025,
        a.z + (Math.random() - 0.5) * 0.025,
        0.85
      );
    }

    geometry.computeBoundingBox();

    const bounds = geometry.boundingBox!;
    const width = bounds.max.x - bounds.min.x;
    const height = bounds.max.y - bounds.min.y;

    const rx = width * 0.51;
    const ry = height * 0.57;
    const rz = width * 0.53;

    // Approximate transparent cranium.
    for (let i = 0; i < 11000; i++) {
      const theta = Math.random() * Math.PI * 2;
      const vertical = Math.random() * 2 - 1;
      const radial = Math.sqrt(1 - vertical * vertical);

      const x = rx * radial * Math.cos(theta);
      const y = ry * vertical + height * 0.12;
      const z = rz * radial * Math.sin(theta) - rz * 0.7;

      // Preserve the original facial surface.
      if (z > 0.05 && y < height * 0.43) continue;

      add(x, y, z, 0.48);
    }

    // Internal floating neural particles.
    for (let i = 0; i < 3500; i++) {
      const theta = Math.random() * Math.PI * 2;
      const vertical = Math.random() * 2 - 1;
      const radial = Math.sqrt(1 - vertical * vertical);
      const r = Math.cbrt(Math.random());

      add(
        rx * radial * Math.cos(theta) * r,
        ry * vertical * r + height * 0.12,
        rz * radial * Math.sin(theta) * r - rz * 0.7,
        0.24
      );
    }

    // Particle-based neck.
    for (let i = 0; i < 4500; i++) {
      const t = Math.random();
      const angle = Math.random() * Math.PI * 2;

      const radius = width * (0.25 + t * 0.12);

      add(
        Math.cos(angle) * radius,
        bounds.min.y - t * height * 0.33,
        Math.sin(angle) * radius - rz * 0.55,
        0.42 * (1 - t * 0.55)
      );
    }

    // Floating particles around the head.
    for (let i = 0; i < 700; i++) {
      add(
        (Math.random() - 0.5) * width * 2.5,
        (Math.random() - 0.5) * height * 1.5,
        (Math.random() - 0.5) * width * 2,
        0.12 + Math.random() * 0.22
      );
    }

    return {
      positions: new Float32Array(positions),
      sizes: new Float32Array(sizes),
      phases: new Float32Array(phases),
      strengths: new Float32Array(strengths),
    };
  }, [geometry]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);

  useFrame(({ clock }) => {
    if (material.current && !reducedMotion) {
      material.current.uniforms.uTime.value =
        clock.elapsedTime;
    }
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aSize"
          args={[particles.sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-aPhase"
          args={[particles.phases, 1]}
        />
        <bufferAttribute
          attach="attributes-aStrength"
          args={[particles.strengths, 1]}
        />
      </bufferGeometry>

      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        vertexShader={`
          uniform float uTime;

          attribute float aSize;
          attribute float aPhase;
          attribute float aStrength;

          varying float vAlpha;
          varying float vPulse;

          void main() {
            vec3 p = position;

            p.x += sin(uTime * 0.8 + aPhase) * 0.008;
            p.y += cos(uTime * 0.7 + aPhase) * 0.008;
            p.z += sin(uTime * 0.6 + aPhase) * 0.008;

            vPulse =
              0.5 + 0.5 * sin(uTime * 1.6 + aPhase);

            vAlpha =
              aStrength * (0.5 + vPulse * 0.5);

            vec4 mv =
              modelViewMatrix * vec4(p, 1.0);

            gl_PointSize =
              aSize * (8.0 / -mv.z);

            gl_Position =
              projectionMatrix * mv;
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          varying float vPulse;

          void main() {
            float d = length(
              gl_PointCoord - vec2(0.5)
            );

            if (d > 0.5) discard;

            float glow =
              1.0 - smoothstep(0.0, 0.5, d);

            vec3 color = mix(
              vec3(0.10, 0.28, 0.55),
              vec3(0.55, 0.85, 1.0),
              vPulse
            );

            gl_FragColor =
              vec4(color, glow * vAlpha);
          }
        `}
      />
    </points>
  );
}
