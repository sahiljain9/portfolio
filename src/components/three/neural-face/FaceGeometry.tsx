import * as THREE from "three";
import type { FaceData } from "../../../utils/faceLandmarks";

export function createFaceGeometry(data: FaceData) {
  const positions = data.points.flatMap(
    p => [p.x, p.y, p.z]
  );

  const neighbours = data.points.map(
    () => new Set<number>()
  );

  for (const [a, b] of data.edges) {
    neighbours[a].add(b);
    neighbours[b].add(a);
  }

  const indices: number[] = [];
  const seen = new Set<string>();

  for (const [a, b] of data.edges) {
    for (const c of neighbours[a]) {
      if (!neighbours[b].has(c)) continue;

      const key = [a, b, c]
        .sort((x, y) => x - y)
        .join("-");

      if (seen.has(key)) continue;
      seen.add(key);

      const p = data.points[a];
      const q = data.points[b];
      const r = data.points[c];

      const cross =
        (q.x - p.x) * (r.y - p.y) -
        (q.y - p.y) * (r.x - p.x);

      indices.push(
        a,
        cross >= 0 ? b : c,
        cross >= 0 ? c : b
      );
    }
  }

  if (!indices.length) {
    throw new Error("No facial triangles generated");
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}
