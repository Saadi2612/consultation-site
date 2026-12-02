/**
 * Portfolio for the home page carousel. `tall` marks full page screenshots:
 * on hover the card scrolls through the whole page. `category` drives the
 * filter tabs, so a tab only exists when a project belongs to it. Nothing
 * here claims a result; it says what was built.
 */
import gleam from "../assets/portfolio/gleam-dental.jpg";
import compassion from "../assets/portfolio/compassion-recovery-page.jpg";
import newlista from "../assets/portfolio/newlista-page.webp";
import paya from "../assets/portfolio/paya-page.jpg";
import seed from "../assets/portfolio/seed.jpg";
import banking from "../assets/portfolio/banking-page.jpg";
import speaker from "../assets/portfolio/keynote-speaker-page.jpg";
import xtraordinari from "../assets/portfolio/xtraordinari-life-page.webp";
import lahoreFutureCity from "../assets/portfolio/lahore-future-city.jpg";

export type Category = "Websites" | "Web apps and dashboards";

export const work: {
  name: string;
  kind: string;
  category: Category;
  image: ImageMetadata;
  alt: string;
  tall: boolean;
}[] = [
  {
    name: "Gleam Dental",
    kind: "Healthcare booking website",
    category: "Websites",
    image: gleam,
    alt: "Gleam Dental website with live appointment openings",
    tall: false,
  },
  {
    name: "Compassion Recovery",
    kind: "Treatment centre website",
    category: "Websites",
    image: compassion,
    alt: "Compassion Recovery website for mental health and addiction treatment",
    tall: true,
  },
  {
    name: "Lahore Future City",
    kind: "Real estate housing project website",
    category: "Websites",
    image: lahoreFutureCity,
    alt: "Lahore Future City website with the development, plot sizes and amenities",
    tall: true,
  },
  {
    name: "Newlista",
    kind: "Real estate resources site",
    category: "Websites",
    image: newlista,
    alt: "Newlista website with real estate tools and financing resources",
    tall: true,
  },
  {
    name: "Seed",
    kind: "Youth finance dashboard",
    category: "Web apps and dashboards",
    image: seed,
    alt: "Seed dashboard showing wallet balance, savings goals and orders",
    tall: false,
  },
  {
    name: "Paya",
    kind: "Fintech app website",
    category: "Websites",
    image: paya,
    alt: "Paya money app website with features, steps and testimonials",
    tall: true,
  },
  {
    name: "Xtraordinari Life",
    kind: "Coaching and consulting website",
    category: "Websites",
    image: xtraordinari,
    alt: "Xtraordinari Life coaching website with services and pricing",
    tall: true,
  },
  {
    name: "Keynote speaker",
    kind: "Personal brand website",
    category: "Websites",
    image: speaker,
    alt: "Website for a keynote speaker with talks, audiences and a video",
    tall: true,
  },
  {
    name: "Digital banking",
    kind: "Banking product website",
    category: "Websites",
    image: banking,
    alt: "Digital banking website with card and balance previews",
    tall: true,
  },
];
