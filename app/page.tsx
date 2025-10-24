import type { Metadata } from "next";
import {
  Navigation,
  Hero,
  About,
  Menu,
  Testimonials,
  Gallery,
  Contact,
  Footer,
} from "@/components";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      {/* <Footer /> */}
    </div>
  );
}
