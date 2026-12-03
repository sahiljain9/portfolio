import {
  Component,
  Suspense,
  type ReactNode,
} from "react";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";

import NeuralPixels from "../three/NeuralPixels";
import NeuralOrbit from "../three/NeuralOrbit";
import NeuralDust from "../three/NeuralDust";

import "../../styles/neural-avatar.css";

class AvatarBoundary extends Component<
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
        <div className="neural-fallback">
          <strong>SJ.</strong>
          <small>3D rendering unavailable</small>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function NeuralAvatar() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="neural-avatar"
      role="img"
      aria-label="Interactive neural pixel portrait"
    >
      <div className="neural-grid" />

      <div className="neural-canvas">
        <AvatarBoundary>
          <Canvas
            camera={{
              position: [0, 0, 6.8],
              fov: 43,
            }}
            dpr={[1, 1.5]}
            frameloop={reducedMotion ? "demand" : "always"}
            gl={{
              alpha: true,
              antialias: true,
            }}
            fallback={
              <div className="neural-fallback">
                <strong>SJ.</strong>
                <small>WebGL unavailable</small>
              </div>
            }
          >
            <Suspense fallback={null}>
              <NeuralPixels
                reducedMotion={reducedMotion}
              />

              <NeuralOrbit
                reducedMotion={reducedMotion}
              />

              <NeuralDust
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </Canvas>
        </AvatarBoundary>
      </div>

      <div className="neural-top">
        <span className="neural-indicator" />
        NEURAL IDENTITY
        <span>V.01</span>
      </div>

      <div className="neural-side">
        <span>AI</span>
        <span>ML</span>
        <span>NLP</span>
        <span>DATA</span>
        <span>SYSTEMS</span>
      </div>

      <div className="neural-scan" />

      <div className="neural-interaction">
        {reducedMotion
          ? "NEURAL POINT CLOUD"
          : "MOVE CURSOR TO INTERACT"}
      </div>
    </div>
  );
}
