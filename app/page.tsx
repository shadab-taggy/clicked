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
  Work,
} from "./components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <BuiltAround />
        <Work />
        <Stack />
        <Process />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
