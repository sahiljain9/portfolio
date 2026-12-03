import FounderProfile from "../components/about/FounderProfile";
import AboutHero from "../components/about/AboutHero";
import AboutStory from "../components/about/AboutStory";
import AboutExpertise from "../components/about/AboutExpertise";
import AboutJourney from "../components/about/AboutJourney";
import AboutPhilosophy from "../components/about/AboutPhilosophy";
import AboutInterests from "../components/about/AboutInterests";
import AboutCTA from "../components/about/AboutCTA";
import HomeFooter from "../components/home/HomeFooter";

import "../styles/about.css";

export default function About() {
  return (
    <>
      <main className="about-page">
        <AboutHero />
      <FounderProfile />
        <AboutStory />
        <AboutExpertise />
        <AboutJourney />
        <AboutPhilosophy />
        <AboutInterests />
        <AboutCTA />
      </main>

      <HomeFooter />
    </>
  );
}
