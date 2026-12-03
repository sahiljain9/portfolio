import {
  FaceLandmarker,
  FilesetResolver,
} from "@mediapipe/tasks-vision";

export interface FaceData {
  points: { x: number; y: number; z: number }[];
  edges: number[][];
}

let pending: Promise<FaceData> | undefined;

async function extractFace(): Promise<FaceData> {
  const base = import.meta.env.BASE_URL;

  const vision = await FilesetResolver.forVisionTasks(
    base + "mediapipe/wasm"
  );

  const detector = await FaceLandmarker.createFromOptions(
    vision,
    {
      baseOptions: {
        modelAssetPath:
          base + "models/face/face_landmarker.task",
        delegate: "CPU",
      },
      runningMode: "IMAGE",
      numFaces: 1,
    }
  );

  try {
    const image = new Image();

    image.src =
      base + "images/profile/profile.jpg";

    await image.decode();

    const result = detector.detect(image);
    const landmarks = result.faceLandmarks[0];

    if (!landmarks || landmarks.length < 468) {
      throw new Error("Face not detected");
    }

    const face = landmarks.slice(0, 468);
    const aspect = image.width / image.height;

    const minX = Math.min(...face.map(p => p.x));
    const maxX = Math.max(...face.map(p => p.x));
    const minY = Math.min(...face.map(p => p.y));
    const maxY = Math.max(...face.map(p => p.y));

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const scale = 3.3 / (maxY - minY);

    return {
      points: face.map(p => ({
        x: (p.x - centerX) * aspect * scale,
        y: -(p.y - centerY) * scale,
        z: -p.z * aspect * scale,
      })),

      edges:
        FaceLandmarker.FACE_LANDMARKS_TESSELATION
          .filter(e => e.start < 468 && e.end < 468)
          .map(e => [e.start, e.end]),
    };

  } finally {
    detector.close();
  }
}

export function loadFace() {
  if (!pending) {
    pending = extractFace().catch(error => {
      pending = undefined;
      throw error;
    });
  }

  return pending;
}
