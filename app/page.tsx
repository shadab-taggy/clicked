import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import {
  BuiltAround,
  Contact,
  Hero,
  Pricing,
  Process,
  Services,
  Stack,
  Testimonials,
  WhatWeDo,
  Work,
  WorkWithUs,
} from "./components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatWeDo />
        <Services />
        <BuiltAround />
        <Work />
        <Stack />
        <Process />
        <Pricing />
        <WorkWithUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
