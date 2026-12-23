import Hero from "@/components/sections/Hero";
import TechTicker from "@/components/sections/TechTicker";
import HomepageCTA from "@/components/sections/HomepageCTA";
import Testimonial from "@/components/sections/Testimonial";
import ProjectCards from "@/components/sections/ProjectCards";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TechTicker />
      <Testimonial />
      <ProjectCards />
      <HomepageCTA />
    </main>
  );
}
