import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function PhotoNeuralParticles({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const texture = useLoader(
    THREE.TextureLoader,
    import.meta.env.BASE_URL +
      "images/profile/profile.jpg"
  );

  const data = useMemo(() => {
    const canvas = document.createElement("canvas");

    const width = 300;
    const height = 340;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d", {
      willReadFrequently: true,
    });

    if (!ctx) {
      throw new Error("Canvas unavailable");
    }

    const image = texture.image as HTMLImageElement;

    const scale = Math.max(
      width / image.width,
      height / image.height
    );

    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;

    ctx.drawImage(
      image,
      (width - drawWidth) / 2,
      (height - drawHeight) / 2,
      drawWidth,
      drawHeight
    );

    const pixels = ctx.getImageData(
      0, 0, width, height
    ).data;

    const positions: number[] = [];
    const colors: number[] = [];
    const sizes: number[] = [];
    const phases: number[] = [];
    const strengths: number[] = [];

    const color = new THREE.Color();

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {

        const i = (y * width + x) * 4;

        const r = pixels[i] / 255;
        const g = pixels[i + 1] / 255;
        const b = pixels[i + 2] / 255;

        const brightness =
          r * 0.299 + g * 0.587 + b * 0.114;

        const nx = (x / width - 0.5) * 2;
        const ny = (0.5 - y / height) * 2;

        // Soft portrait boundary.
        const edge = Math.max(
          Math.abs(nx),
          Math.abs(ny)
        );

        const fade = 1 - THREE.MathUtils.smoothstep(
          edge, 0.78, 1
        );

        if (fade < 0.03) continue;

        // Subtle depth without replacing facial shape.
        const depth =
          Math.exp(
            -(nx * nx * 3 + ny * ny * 2)
          ) * 0.28;

        positions.push(
          nx * 1.65,
          ny * 1.87,
          depth + brightness * 0.08
        );

        // Preserve photo contrast with neural blue tint.
        const shade =
          Math.pow(brightness, 0.85);

        color.setRGB(
          0.06 + shade * 0.66,
          0.13 + shade * 0.72,
          0.25 + shade * 0.73
        );

        colors.push(color.r, color.g, color.b);

        sizes.push(
          1.15 + Math.random() * 0.85
        );

        phases.push(
          Math.random() * Math.PI * 2
        );

        strengths.push(
          fade * (0.35 + (1 - brightness) * 0.65)
        );
      }
    }

    return {
      positions: new Float32Array(positions),
      colors: new Float32Array(colors),
      sizes: new Float32Array(sizes),
      phases: new Float32Array(phases),
      strengths: new Float32Array(strengths),
    };

  }, [texture]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(10, 10) },
    uInteraction: { value: 0 },
  }), []);

  useFrame((state, delta) => {
    if (!group.current || !material.current) return;
    if (reducedMotion) return;

    const t = state.clock.elapsedTime;

    material.current.uniforms.uTime.value = t;

    material.current.uniforms.uPointer.value.set(
      state.pointer.x * 1.65,
      state.pointer.y * 1.87
    );

    material.current.uniforms.uInteraction.value = 1;

    group.current.rotation.y =
      THREE.MathUtils.damp(
        group.current.rotation.y,
        state.pointer.x * 0.14,
        4,
        delta
      );

    group.current.rotation.x =
      THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.08,
        4,
        delta
      );

    group.current.position.y =
      Math.sin(t * 0.65) * 0.025;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.positions, 3]}
          />

          <bufferAttribute
            attach="attributes-aColor"
            args={[data.colors, 3]}
          />

          <bufferAttribute
            attach="attributes-aSize"
            args={[data.sizes, 1]}
          />

          <bufferAttribute
            attach="attributes-aPhase"
            args={[data.phases, 1]}
          />

          <bufferAttribute
            attach="attributes-aStrength"
            args={[data.strengths, 1]}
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
            uniform vec2 uPointer;
            uniform float uInteraction;

            attribute vec3 aColor;
            attribute float aSize;
            attribute float aPhase;
            attribute float aStrength;

            varying vec3 vColor;
            varying float vAlpha;
            varying float vGlow;

            void main() {
              vec3 p = position;

              float distanceToPointer =
                distance(p.xy, uPointer);

              float influence =
                exp(-distanceToPointer * 4.0)
                * uInteraction;

              p.z += influence * 0.12;

              p.x += sin(uTime + aPhase)
                * influence * 0.025;

              p.y += cos(uTime + aPhase)
                * influence * 0.025;

              float wave = sin(
                p.y * 5.0 -
                uTime * 1.4
              );

              vGlow = pow(
                max(0.0, wave), 12.0
              );

              vColor = aColor;

              vAlpha = aStrength *
                (0.9 + 0.1 *
                  sin(uTime + aPhase));

              vec4 mv = modelViewMatrix *
                vec4(p, 1.0);

              gl_PointSize =
                aSize * (7.5 / -mv.z);

              gl_Position =
                projectionMatrix * mv;
            }
          `}

          fragmentShader={`
            varying vec3 vColor;
            varying float vAlpha;
            varying float vGlow;

            void main() {
              float d = length(
                gl_PointCoord - vec2(0.5)
              );

              if (d > 0.5) discard;

              float alpha =
                1.0 - smoothstep(
                  0.16, 0.5, d
                );

              vec3 color = mix(
                vColor,
                vec3(0.15, 0.65, 1.0),
                vGlow * 0.45
              );

              gl_FragColor = vec4(
                color,
                alpha * vAlpha
              );
            }
          `}
        />
      </points>
    </group>
  );
}
