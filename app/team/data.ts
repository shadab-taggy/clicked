// Placeholder team. Swap the names, roles and `photo` paths (files in /public/team) when real details arrive.
export type Tone = "mist" | "sage" | "blush" | "moss";

export type Person = { name: string; role: string; tone: Tone; photo?: string };

export const values = [
  "Brilliant at what they build",
  "Genuinely care about our clients",
  "Want to grow alongside the business",
];

export const people: Person[] = [
  { name: "Mark Leeming", role: "Founder", tone: "mist", photo: "/team/mark.jpg" },
  { name: "Annie Stacey", role: "Founder", tone: "blush", photo: "/team/annie-story.jpg" },
];

export const techTeam: Person[] = [
  { name: "Nadeem", role: "Senior Software Developer", tone: "blush", photo: "/team/nadeem.jpg" },
  { name: "Mohammad Shadab", role: "Software Developer", tone: "mist", photo: "/team/shadab.jpg" },
];
