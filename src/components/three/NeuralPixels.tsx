import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  reducedMotion: boolean;
}

export default function NeuralPixels({
  reducedMotion,
}: Props) {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);

  const texture = useLoader(
    THREE.TextureLoader,
    import.meta.env.BASE_URL +
      "images/profile/profile.jpg"
  );

  const data = useMemo(() => {
    const canvas = document.createElement("canvas");

    canvas.width = 170;
    canvas.height = 190;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Canvas unavailable");
    }

    const image = texture.image as HTMLImageElement;

    const scale = Math.max(
      canvas.width / image.width,
      canvas.height / image.height
    );

    const w = image.width * scale;
    const h = image.height * scale;

    ctx.drawImage(
      image,
      (canvas.width - w) / 2,
      (canvas.height - h) / 2,
      w,
      h
    );

    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    const positions: number[] = [];
    const colors: number[] = [];
    const scatter: number[] = [];

    const color = new THREE.Color();

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {

        const index =
          (y * canvas.width + x) * 4;

        const r = pixels[index] / 255;
        const g = pixels[index + 1] / 255;
        const b = pixels[index + 2] / 255;

        const nx = x / canvas.width;
        const ny = y / canvas.height;

        const px = (nx - 0.5) * 3.5;
        const py = (0.5 - ny) * 3.9;

        // Approximate portrait depth.
        const face =
          Math.exp(
            -Math.pow((nx - 0.46) / 0.24, 2)
            -Math.pow((ny - 0.38) / 0.29, 2)
          );

        const brightness =
          (r + g + b) / 3;

        const pz =
          face * 0.42 +
          brightness * 0.07;

        // Soft silhouette around the portrait.
        const silhouette =
          Math.pow((nx - 0.5) / 0.53, 2) +
          Math.pow((ny - 0.54) / 0.65, 2);

        if (silhouette > 1) continue;

        positions.push(px, py, pz);

        color.setRGB(
          r * 0.92,
          g * 0.95,
          Math.min(1, b * 1.04),
          THREE.SRGBColorSpace
        );

        colors.push(
          color.r,
          color.g,
          color.b
        );

        scatter.push(
          px + (Math.random() - 0.5) * 2.2,
          py + (Math.random() - 0.5) * 2.2,
          pz + (Math.random() - 0.5) * 2.5
        );
      }
    }

    return {
      original: new Float32Array(positions),
      positions: new Float32Array(positions),
      colors: new Float32Array(colors),
      scatter: new Float32Array(scatter),
    };
  }, [texture]);

  const dispersion = useRef(0);

  useFrame((state, delta) => {
    if (!points.current || !group.current) return;
    if (reducedMotion) return;

    const t = state.clock.elapsedTime;

    const distance = Math.hypot(
      state.pointer.x,
      state.pointer.y
    );

    const target = distance > 0.12
      ? Math.min(distance * 0.16, 0.2)
      : 0;

    dispersion.current = THREE.MathUtils.damp(
      dispersion.current,
      target,
      4,
      delta
    );

    group.current.rotation.y =
      THREE.MathUtils.damp(
        group.current.rotation.y,
        state.pointer.x * 0.28 +
          Math.sin(t * 0.4) * 0.06,
        4,
        delta
      );

    group.current.rotation.x =
      THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.12,
        4,
        delta
      );

    group.current.position.y =
      Math.sin(t * 0.8) * 0.035;

    const attribute =
      points.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;

    const array = attribute.array as Float32Array;

    for (let i = 0; i < array.length; i += 3) {
      const wave =
        Math.sin(t * 1.6 + i * 0.018) * 0.008;

      array[i] = THREE.MathUtils.lerp(
        data.original[i],
        data.scatter[i],
        dispersion.current
      );

      array[i + 1] = THREE.MathUtils.lerp(
        data.original[i + 1],
        data.scatter[i + 1],
        dispersion.current
      );

      array[i + 2] = THREE.MathUtils.lerp(
        data.original[i + 2],
        data.scatter[i + 2],
        dispersion.current
      ) + wave;
    }

    attribute.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[data.colors, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          size={0.024}
          vertexColors
          sizeAttenuation
          transparent
          opacity={0.97}
        />
      </points>
    </group>
  );
}
