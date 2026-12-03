import { useMemo } from "react";
import type { FaceData } from "../../../utils/faceLandmarks";

export default function NeuralConnections({
  data,
}: {
  data: FaceData;
}) {
  const positions = useMemo(() => {
    const result: number[] = [];

    data.edges.forEach(([a, b], i) => {
      if (i % 3 !== 0) return;

      const p = data.points[a];
      const q = data.points[b];

      result.push(
        p.x, p.y, p.z + 0.02,
        q.x, q.y, q.z + 0.02
      );
    });

    return new Float32Array(result);
  }, [data]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <lineBasicMaterial
        color="#77BFFF"
        transparent
        opacity={0.22}
        depthWrite={false}
      />
    </lineSegments>
  );
}
