// Prices in KWD always carry three decimals.
export const kwd = (n: number) => `${n.toFixed(3)} KWD`;

export type Program = {
  id: string;
  name: string;
  ages: string;
  minAge: number;
  maxAge: number;
  blurb: string;
  price: number;
};

export const programs: Program[] = [
  {
    id: "ducklings",
    name: "Ducklings",
    ages: "Ages 3–5",
    minAge: 3,
    maxAge: 5,
    blurb: "Water confidence first. Floating, kicking, breathing. Parent on deck.",
    price: 45,
  },
  {
    id: "starfish",
    name: "Starfish",
    ages: "Ages 5–7",
    minAge: 5,
    maxAge: 7,
    blurb: "First strokes. Front crawl and back, unaided, across the pool.",
    price: 50,
  },
  {
    id: "dolphins",
    name: "Dolphins",
    ages: "Ages 7–9",
    minAge: 7,
    maxAge: 9,
    blurb: "All four strokes. Turns, dives and the first 100 metres.",
    price: 55,
  },
  {
    id: "squad",
    name: "Squad",
    ages: "Ages 9–12",
    minAge: 9,
    maxAge: 12,
    blurb: "Race-ready. Technique, endurance and club galas.",
    price: 65,
  },
];

export type Season = {
  id: string;
  name: string;
  dates: string;
  weeks: string;
  open: boolean;
};

export const seasons: Season[] = [
  { id: "winter", name: "Winter", dates: "3 Jan – 25 Feb", weeks: "Weeks 1–8", open: true },
  { id: "spring", name: "Spring", dates: "7 Mar – 29 Apr", weeks: "Weeks 1–8", open: true },
  { id: "summer", name: "Summer", dates: "6 Jun – 28 Aug", weeks: "Weeks 1–12", open: false },
];

export const groups = [
  { id: "am", name: "Morning", time: "9–10 am", spots: 4 },
  { id: "pm", name: "Afternoon", time: "4–5 pm", spots: 2 },
  { id: "eve", name: "Evening", time: "6–7 pm", spots: 0 },
];

export const coaches = [
  { name: "Coach Fatima", role: "Head coach · ASCA Level 3", years: "12 years" },
  { name: "Coach Omar", role: "Squad coach · Former national team", years: "9 years" },
  { name: "Coach Sara", role: "Ducklings lead · Infant aquatics", years: "7 years" },
];

export const branches = [
  { name: "Salmiya", address: "Block 10, Salem Al Mubarak St", hours: "Sat–Thu 8:00–21:00 · Fri 14:00–21:00", x: "62%", y: "34%" },
  { name: "Kuwait City", address: "Sharq, Arabian Gulf St", hours: "Sat–Thu 8:00–21:00 · Fri 14:00–21:00", x: "30%", y: "22%" },
  { name: "Ahmadi", address: "Block 5, Mall Avenue", hours: "Sat–Thu 8:00–21:00 · Fri 14:00–21:00", x: "48%", y: "74%" },
];

export const stats = [
  { value: "3", label: "Pools" },
  { value: "1:4", label: "Coach to swimmers" },
  { value: "2,400", label: "Swimmers taught" },
  { value: "12", label: "Coaches" },
];
