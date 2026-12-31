import HeroSlider from "../components/hero/HeroSlider";
import DonorSection from "../components/donors/DonorSection";
import WorkSection from "../components/sections/WorkSection";
import RulesSection from "../components/sections/RulesSection";
import TeamSection from "../components/sections/TeamSection";
import DonationSection from "../components/sections/DonationSection";
import ContactSection from "../components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <DonorSection />
      <WorkSection />
      <RulesSection />
      <TeamSection />
      <DonationSection />
      <ContactSection />
    </>
  );
}
