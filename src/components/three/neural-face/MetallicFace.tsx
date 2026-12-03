import * as THREE from "three";

export default function MetallicFace({
  geometry,
}: {
  geometry: THREE.BufferGeometry;
}) {
  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial
        color="#526579"
        metalness={0.75}
        roughness={0.28}
        clearcoat={0.8}
        clearcoatRoughness={0.2}
        side={THREE.DoubleSide}
        emissive="#17283D"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}
