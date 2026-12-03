import FounderProfile from "../components/about/FounderProfile";
import Hero from "../components/home/Hero";
import Introduction from "../components/home/Introduction";
import FeaturedProjects from "../components/home/FeaturedProjects";
import SkillsPreview from "../components/home/SkillsPreview";
import JourneyPreview from "../components/home/JourneyPreview";
import ResearchPreview from "../components/home/ResearchPreview";
import GitHubPreview from "../components/home/GitHubPreview";
import ContactPreview from "../components/home/ContactPreview";
import HomeFooter from "../components/home/HomeFooter";

import "../styles/home.css";
import "../styles/brain.css";
import "../styles/home-sections.css";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Introduction />
      <FounderProfile />
        <FeaturedProjects />
        <SkillsPreview />
        <JourneyPreview />
        <ResearchPreview />
        <GitHubPreview />
        <ContactPreview />
      </main>

      <HomeFooter />
    </>
  );
}
