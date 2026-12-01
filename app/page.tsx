import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import {
  BuiltAround,
  Contact,
  Hero,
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
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
