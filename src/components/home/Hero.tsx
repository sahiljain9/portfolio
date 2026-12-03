import { lazy, Suspense } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import ErrorBoundary from "../ui/ErrorBoundary";

const Scene = lazy(() => import("../three/Scene"));

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero">

      <div className="hero-glow" />
      <div className="hero-grid" />

      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.9 }}
        >

          <div className="hero-status">
            <span className="status-dot" />
            Exploring the future of technology
          </div>

          <p className="hero-eyebrow">
            AI · SOFTWARE · INNOVATION
          </p>

          <h1 className="hero-title">
            Sahil
            <br />
            <span>Sanjay Jain.</span>
          </h1>

          <h2 className="hero-tagline">
            Think. Build. Evolve.
          </h2>

          <p className="hero-description">
            Building intelligent systems, modern software
            and meaningful digital experiences through
            artificial intelligence and engineering.
          </p>

          <div className="hero-buttons">

            <Link to="/projects" className="hero-primary">
              Explore Projects ↗
            </Link>

            <Link to="/about" className="hero-secondary">
              About Me
            </Link>

          </div>

          <div className="hero-location">
            BASED IN IRELAND
            <span />
            BUILDING FOR THE WORLD
          </div>

        </motion.div>

        <div className="hero-visual">

          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />

          <div className="hero-canvas">
            {reducedMotion ? (
              <div className="sculpture-fallback" />
            ) : (
              <ErrorBoundary
                fallback={<div className="sculpture-fallback" />}
              >
                <Suspense
                  fallback={<div className="sculpture-fallback" />}
                >
                  <Scene />
                </Suspense>
              </ErrorBoundary>
            )}
          </div>

          <div className="visual-label">
            <span>01 — Artificial Intelligence</span>
            <span>INTERACTIVE EXPERIENCE</span>
          </div>

        </div>

      </div>

      <div className="hero-bottom">
        <span>PERSONAL PORTFOLIO</span>
        <a href="#introduction">SCROLL TO EXPLORE ↓</a>
        <span>DESIGNED TO EVOLVE</span>
      </div>

    </section>
  );
}
