import Navigation from "./components/Navigation";
import RecruiterHero from "./components/RecruiterHero";
import {
  Achievements,
  Contact,
  Experience,
  Expertise,
  FeaturedProjects,
  Footer,
  IndustryExperience,
  Overview,
  RecruiterValue,
  Stack,
} from "./components/sections";

export default function NewApp() {
  return (
    <main className="portfolio">
      <a className="skip-link" href="#overview">Skip to main content</a>
      <Navigation />
      <RecruiterHero />
      <Achievements />
      <IndustryExperience />
      <Overview />
      <RecruiterValue />
      <FeaturedProjects />
      <Experience />
      <Expertise />
      <Stack />
      <Contact />
      <Footer />
    </main>
  );
}
