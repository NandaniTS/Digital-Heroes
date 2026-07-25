import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FaQ";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <main>
      <Hero />

      <Features />

      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}
