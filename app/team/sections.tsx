import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../components/Reveal";
import { mosaic, people, techTeam, values, type Person, type Tone } from "./data";

const toneBg: Record<Tone, string> = {
  mist: "bg-mist",
  sage: "bg-sage/55",
  blush: "bg-blush",
  moss: "bg-moss",
};

function Silhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 120" aria-hidden className={`text-moss/20 ${className}`} fill="currentColor">
      <circle cx="50" cy="42" r="18" />
      <path d="M8 120C8 88 28 74 50 74s42 14 42 46Z" />
    </svg>
  );
}

function Portrait({ person, className }: { person: Person; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.5rem] ${toneBg[person.tone]} ${className}`}>
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
      ) : (
        <Silhouette className="absolute inset-x-[12%] bottom-0 h-[88%] w-[76%]" />
      )}
    </div>
  );
}

export function TeamHero() {
  return (
    <section className="overflow-hidden bg-mist/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-14 md:grid-cols-[1fr_1.1fr] md:pt-0">
        <div className="rise md:py-24">
          <p className="label text-sage">Our team</p>
          <h1 className="h-display mt-5 text-[clamp(2.4rem,5.6vw,4.2rem)]">
            The people
            <br />
            behind Clicked.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-moss/80">
            Our team is at the heart of everything we do, from advising founders and shaping ideas to
            building the software that makes them click.
          </p>
        </div>

        <div aria-hidden className="relative flex h-[22rem] gap-3 md:h-[30rem] md:gap-4">
          {mosaic.map((column, c) => (
            <div
              key={c}
              className={`flex flex-1 flex-col gap-3 md:gap-4 ${
                c === 1 ? "-translate-y-12 md:-translate-y-20" : "translate-y-6 md:-translate-y-4"
              }`}
            >
              {column.map((tile, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-2xl ${toneBg[tile.tone]} ${
                    tile.tall ? "h-40 md:h-60" : "h-28 md:h-44"
                  }`}
                >
                  <Image
                    src={tile.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 190px, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:gap-16 md:py-28">
      <Reveal>
        <h2 className="h-display text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.15]">
          We&apos;re incredibly passionate about building a team of people who are...
        </h2>
      </Reveal>
      <ol className="flex flex-col justify-center gap-6">
        {values.map((value, i) => (
          <Reveal key={value} delay={i * 90}>
            <li className="flex items-baseline gap-5 border-b border-moss/15 pb-6">
              <span className="w-8 text-lg text-sage">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-display text-[clamp(1.2rem,2.2vw,1.6rem)]">{value}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function PersonCard({ person }: { person: Person }) {
  return (
    <li className="flex flex-col gap-5">
      <Portrait person={person} className="aspect-[4/5]" />
      <div>
        <p className="font-display text-2xl leading-tight">{person.name}</p>
        <p className="mt-1.5 text-moss/70">{person.role}</p>
      </div>
    </li>
  );
}

export function PeopleBehindClicked() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <hr className="border-moss/15" />
      <Reveal className="mt-14">
        <h2 className="h-display max-w-lg text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.1]">
          Meet the people behind Clicked
        </h2>
      </Reveal>
      <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
        {people.map((person, i) => (
          <Reveal key={i} delay={i * 80}>
            <PersonCard person={person} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function TechTeam() {
  return (
    <section className="bg-mist/60">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_auto] md:gap-16 md:py-20">
        <Reveal>
          <h2 className="h-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.15]">
            The team behind
            <br />
            our tech
          </h2>
        </Reveal>
        <ul className="flex flex-col gap-5 sm:flex-row">
          {techTeam.map((person, i) => (
            <Reveal key={i} delay={i * 100}>
              <li className="flex w-full flex-col gap-5 rounded-[1.75rem] bg-ivory p-4 sm:w-[19rem]">
                <Portrait person={person} className="aspect-[4/4.6]" />
                <div className="px-1 pb-2">
                  <p className="font-display text-2xl leading-tight">{person.name}</p>
                  <p className="mt-1.5 text-moss/70">{person.role}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Community() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <Reveal className="mx-auto max-w-xl text-center">
          <h2 className="h-display text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.1]">
            Building Clicked isn&apos;t just about building great software.
          </h2>
          <p className="mt-5 text-lg font-medium text-moss/70">
            It&apos;s about creating something people love working on, and that starts with the people behind it.
          </p>
          <Link
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-moss px-6 py-3 text-sm font-medium text-ivory transition-transform active:scale-[0.97]"
          >
            Book a discovery call
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
