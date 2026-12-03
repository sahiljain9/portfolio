import {
  Environment,
  Lightformer,
} from "@react-three/drei";

export default function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.65} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
        color="#FFFFFF"
      />

      <pointLight
        position={[-4, 2, 2]}
        intensity={18}
        color="#C7CBD1"
      />

      <pointLight
        position={[4, -2, -2]}
        intensity={14}
        color="#A5B4C8"
      />

      <Environment resolution={128}>
        <Lightformer
          intensity={4}
          position={[0, 5, -4]}
          scale={[10, 5, 1]}
          color="#FFFFFF"
        />

        <Lightformer
          intensity={3}
          position={[-5, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 8, 1]}
          color="#DCE2EA"
        />
      </Environment>
    </>
  );
}
