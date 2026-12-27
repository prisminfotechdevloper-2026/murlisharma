import PageShell from "@/components/shared/PageShell";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import HavanPujaSection from "@/components/home/HavanPujaSection";
import PreviousHavanSlider from "@/components/home/PreviousHavanSlider";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildPujaCatalogSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <PageShell overlayNavbar>
      <JsonLd data={buildBreadcrumbSchema([{ name: "होम", path: "/" }])} />
      <JsonLd data={buildPujaCatalogSchema()} />
      <HeroSection />
      <AboutSection />
      <HavanPujaSection />
      <PreviousHavanSlider />
      <TestimonialsSection />
    </PageShell>
  );
}
