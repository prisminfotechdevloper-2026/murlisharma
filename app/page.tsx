import PageShell from "@/components/shared/PageShell";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import HavanPujaSection from "@/components/home/HavanPujaSection";
import PreviousHavanSlider from "@/components/home/PreviousHavanSlider";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <PageShell overlayNavbar>
      <HeroSection />
      <AboutSection />
      <HavanPujaSection />
      <PreviousHavanSlider />
      <TestimonialsSection />
    </PageShell>
  );
}
