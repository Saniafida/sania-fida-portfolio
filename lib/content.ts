/**
 * Everything personal lives here. Empty strings are hidden or shown as
 * "coming soon" on the site, so fill in what is true and leave the rest.
 */
export const contact = {
  email: "",     // e.g. "you@example.com"
  linkedin: "",  // full profile URL
  github: "",    // full profile URL
  /** Optional form service URL (Formspree, Web3Forms, your own API).
   *  Without it, the form opens the visitor's email app addressed to `email`. */
  formEndpoint: "",
};

export const roles = ["Full-Stack Developer", "Flutter Developer", "Mobile App Developer", "Game Developer"];

export const skills = [
  { id: "flutter", name: "Flutter and Dart", line: "Cross-platform mobile apps from a single Dart codebase.", color: "#67e8f9" },
  { id: "android", name: "Java and Android", line: "Native Android development in Java.", color: "#a78bfa" },
  { id: "laravel", name: "Laravel and PHP", line: "Server-side applications, routing and data with Laravel.", color: "#c084fc" },
  { id: "supabase", name: "Supabase and REST APIs", line: "Databases, authentication and APIs behind web and mobile apps.", color: "#5eead4" },
  { id: "web", name: "JavaScript and Web", line: "Interactive, responsive interfaces for the browser.", color: "#818cf8" },
  { id: "unity", name: "Unity and Games", line: "Game mechanics, puzzles and casual mobile play in Unity.", color: "#8b5cf6" },
  { id: "uiux", name: "UI/UX and Testing", line: "Designing clear flows, then testing that they hold up.", color: "#22d3ee" },
] as const;

export type Project = {
  id: "tile" | "trail" | "guardx" | "uble" | "eventro";
  name: string;
  kind: string;
  summary: string;
  role: string;   // your part in it
  stack: string;  // what it is built with
  link: string;   // store, repo or demo URL
  image: string;  // put a real screenshot in /public, e.g. "/tile.png"
};

export const projects: Project[] = [
  { id: "tile", name: "Tile Cruncher", kind: "Mobile puzzle game", summary: "A puzzle game for mobile devices.", role: "", stack: "", link: "", image: "" },
  { id: "trail", name: "Color Match Trail", kind: "Casual mobile game", summary: "A casual mobile game themed around matching colours.", role: "", stack: "", link: "", image: "" },
  { id: "guardx", name: "GuardX", kind: "Face detection and vehicle security", summary: "A security project that applies face detection to protecting vehicles.", role: "", stack: "", link: "", image: "" },
  { id: "uble", name: "UBLE", kind: "Mobile application", summary: "A mobile application.", role: "", stack: "", link: "", image: "" },
  { id: "eventro", name: "Eventro", kind: "Mobile application", summary: "A mobile application.", role: "", stack: "", link: "", image: "" },
];

/** `period` stays hidden until you fill it in. */
export const experience = [
  { title: "App Developer", place: "Sata Technologies", period: "", text: "Developing mobile applications." },
  { title: "Visiting Associate Professor", place: "Computer Science faculty", period: "", text: "Teaching computer science to the next group of developers." },
  { title: "National Assessor", place: "NAVTTC", period: "", text: "Assessing trainee competence for the National Vocational and Technical Training Commission." },
  { title: "Full-Stack Development", place: "Web and mobile", period: "", text: "Building interfaces, back ends and the APIs that join them." },
];

/** Empty fields stay hidden. */
export const education = {
  degree: "Computer Science",
  status: "Graduate",
  institution: "",
  years: "",
  details: "",
};

export const title = "Full-Stack, Mobile App and Game Developer";

export const nav = [
  ["about", "About"], ["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["education", "Education"], ["contact", "Contact"],
] as const;
