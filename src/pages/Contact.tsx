import PortfolioPage from "../components/ui/PortfolioPage";
import ContactForm from "../components/contact/ContactForm";
import ContactLinks from "../components/contact/ContactLinks";

export default function Contact() {
  return (
    <PortfolioPage
      eyebrow="Professional connections"
      title="Let's connect."
      accent="Build something."
      description="Open to professional opportunities, technical discussions and meaningful collaborations."
    >
      <section className="career-section contact-layout">
        <ContactLinks />
        <ContactForm />
      </section>
    </PortfolioPage>
  );
}
