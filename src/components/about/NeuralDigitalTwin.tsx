import {
  Component,
  Suspense,
  type ReactNode,
} from "react";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";

import PhotoNeuralParticles from "../three/PhotoNeuralParticles";
import PhotoNeuralDust from "../three/PhotoNeuralDust";

import "../../styles/digital-twin.css";

function OriginalPortrait() {
  return (
    <img
      className="neural-original-fallback"
      src={
        import.meta.env.BASE_URL +
        "images/profile/profile.jpg"
      }
      alt="Professional portrait"
    />
  );
}

class PortraitBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? <OriginalPortrait />
      : this.props.children;
  }
}

export default function NeuralDigitalTwin() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div
      className="digital-twin neural-photo"
      role="img"
      aria-label="Animated neural particle portrait"
    >
      <div className="twin-header">
        <i />
        NEURAL IDENTITY
        <span>V.04</span>
      </div>

      <div className="twin-canvas">
        <PortraitBoundary>
          <Canvas
            camera={{
              position: [0, 0, 6.4],
              fov: 40,
            }}
            dpr={[1, 1.5]}
            frameloop={
              reducedMotion ? "demand" : "always"
            }
            gl={{
              alpha: true,
              antialias: true,
            }}
            fallback={<OriginalPortrait />}
          >
            <Suspense fallback={null}>
              <PhotoNeuralParticles
                reducedMotion={reducedMotion}
              />

              <PhotoNeuralDust
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </Canvas>
        </PortraitBoundary>
      </div>

      <div className="twin-metrics">
        <span>ORIGINAL PORTRAIT</span>
        <span>NEURAL PIXELS</span>
        <span>WEBGL</span>
      </div>

      <div className="twin-instruction">
        {reducedMotion
          ? "NEURAL IDENTITY"
          : "MOVE CURSOR TO INTERACT"}
      </div>
    </div>
  );
}
