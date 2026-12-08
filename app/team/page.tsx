import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { Community, OurStory, PeopleBehindClicked, TeamHero, TechTeam, Values } from "./sections";

export const metadata: Metadata = {
  title: "Clicked — Meet the team",
  description:
    "The people behind Clicked, from advising founders and shaping ideas to building the software that makes them click.",
};

export default function TeamPage() {
  return (
    <>
      <Nav />
      <main>
        <TeamHero />
        <Values />
        <PeopleBehindClicked />
        <OurStory />
        <TechTeam />
        <Community />
      </main>
      <Footer />
    </>
  );
}
