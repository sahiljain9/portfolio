import "./styles/portfolio-modules.css";
import ExploreMenu from "./components/layout/ExploreMenu";
import Updates from "./pages/Updates";
import Contact from "./pages/Contact";
import Resume from "./pages/Resume";
import Playground from "./pages/Playground";
import Gallery from "./pages/Gallery";
import Activities from "./pages/Activities";
import Achievements from "./pages/Achievements";
import Certifications from "./pages/Certifications";
import Journey from "./pages/Journey";
import GitHub from "./pages/GitHub";
import Lab from "./pages/Lab";
import Research from "./pages/Research";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Education from "./pages/Education";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";

import "./styles/themes.css";

function ComingSoon({ title }: { title: string }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sm tracking-widest text-zinc-500">
        PORTFOLIO
      </p>

      <h1 className="text-6xl font-bold mt-6">
        {title}
      </h1>

      <p className="text-zinc-500 mt-6">
        This section is currently in development.
      </p>

      <Link to="/" className="mt-8 text-slate-600">
        Return Home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <ExploreMenu />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/github" element={<GitHub />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/research" element={<Research />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects/:projectId" element={<ProjectDetail />} />
        <Route path="/projects" element={<Projects />} />

        <Route path="/about" element={<About />} />

        {([] as string[]).map((page) => (
          <Route
            key={page}
            path={"/" + page}
            element={
              <ComingSoon
                title={
                  page.charAt(0).toUpperCase() +
                  page.slice(1)
                }
              />
            }
          />
        ))}

        <Route
          path="*"
          element={<ComingSoon title="Page Not Found" />}
        />
      </Routes>
    </>
  );
}
