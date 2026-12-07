import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { Reveal } from "../components/Reveal";

export const metadata: Metadata = {
  title: "Clicked — About us",
  description:
    "Why Mark and Annie started Clicked: straight talk, fair pricing and a small, dedicated team in your corner.",
};

const story = [
  "Mark and Annie have spent more than 20 years building and running businesses, working hands-on with technology along the way. They’ve seen what works, what doesn’t, and what quietly costs people far more than it should.",
  "Annie learned that last lesson the hard way. Early on, she trusted a tech agency with her business and lost her life savings in the process. It was a painful experience, but it opened her eyes to how many cowboys are out there, and how easy it is for good people with big ideas to be taken advantage of.",
  "That’s why Clicked exists. Mark and Annie wanted to take everything they’ve learned, the wins and the hard knocks, and use it to help others build with confidence.",
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="overflow-hidden bg-mist/60">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center md:py-24">
            <p className="label rise text-sage">About us</p>
            <h1 className="h-display rise mt-5 text-[clamp(2.4rem,5.6vw,4.2rem)]">
              Why we started
              <br />
              Clicked.
            </h1>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-24">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-mist">
              <Image
                src="/about/founder.jpg"
                alt="Annie, co-founder of Clicked"
                fill
                sizes="(min-width: 768px) 480px, 100vw"
                className="object-cover object-[50%_30%]"
                priority
              />
            </div>
          </Reveal>
          <div className="flex flex-col gap-6 text-lg leading-relaxed text-moss/80 md:pt-4">
            {story.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-mist/60">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
            <Reveal>
              <p className="label text-sage">Our tech</p>
              <p className="mt-5 text-lg leading-relaxed text-moss/80">
                Leading the tech side is Nadeem, Clicked’s CTO. With deep experience in AI, modern hosting
                and the latest development tools, he’s always learning and staying ahead of what’s next, so
                clients get technology that’s built the modern way. Just as importantly, he never loses sight
                of the personal touch, with every project carefully checked and quality-assured before it goes
                anywhere near you.
              </p>
            </Reveal>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="h-display text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.1]">
                Because sometimes you need help getting your ideas to click into place
              </h2>
              <p className="mt-5 text-lg font-medium text-moss/70">
                Whether you’ve got a big idea, a business that needs a fresh perspective or tech that just
                isn’t working for you, we’d love to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/#contact"
                  className="rounded-full bg-moss px-6 py-3 text-sm font-medium text-ivory transition-transform active:scale-[0.97]"
                >
                  Send us a message
                </Link>
                <Link
                  href="/#contact"
                  className="rounded-full border border-moss/25 px-6 py-3 text-sm font-medium transition-opacity hover:opacity-60"
                >
                  Book a free discovery call
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
