import {
  Component,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";

import {
  loadFace,
  type FaceData,
} from "../../utils/faceLandmarks";

import DigitalTwin from "../three/neural-face/DigitalTwin";

import "../../styles/digital-twin.css";

class TwinBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="twin-loading">
          3D rendering unavailable
        </div>
      );
    }

    return this.props.children;
  }
}

export default function NeuralDigitalTwin() {
  const [data, setData] = useState<FaceData | null>(null);
  const [error, setError] = useState("");
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    let active = true;

    loadFace()
      .then(result => {
        if (active) setData(result);
      })
      .catch(error => {
        console.error("Digital Twin:", error);

        if (active) {
          setError("Facial geometry unavailable");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="digital-twin"
      role="img"
      aria-label="Transparent neural particle head"
    >
      <div className="twin-header">
        <i />
        NEURAL CONSCIOUSNESS
        <span>V.03</span>
      </div>

      <div className="twin-canvas">
        {data ? (
          <TwinBoundary>
            <Canvas
              camera={{
                position: [0, 0, 6.8],
                fov: 40,
              }}
              dpr={[1, 1.5]}
              frameloop={
                reducedMotion ? "demand" : "always"
              }
              gl={{ alpha: true, antialias: true }}
              fallback={
                <div className="twin-loading">
                  WebGL unavailable
                </div>
              }
            >
              <DigitalTwin
                data={data}
                reducedMotion={reducedMotion}
              />
            </Canvas>
          </TwinBoundary>
        ) : (
          <div className="twin-loading">
            <strong>SJ.</strong>
            <small>
              {error || "Constructing neural geometry..."}
            </small>
          </div>
        )}
      </div>

      <div className="twin-metrics">
        {data ? (
          <>
            <span>468 LANDMARKS</span>
            <span>3D POINT CLOUD</span>
          </>
        ) : (
          <span>{error ? "UNAVAILABLE" : "INITIALISING"}</span>
        )}
      </div>

      <div className="twin-instruction">
        {reducedMotion
          ? "3D NEURAL IDENTITY"
          : "MOVE CURSOR TO EXPLORE"}
      </div>
    </div>
  );
}
