export const PROFILE_LINKS = {
  github: "https://github.com/sulakova-s",
  hh: "https://spb.hh.ru/resume/6454c45eff1082845d0039ed1f4e59386a7461",
};

export const navigation = [
  { href: "#about", label: "about" },
  { href: "#projects", label: "projects" },
  { href: "#experience", label: "experience", disabled: true },
  { href: "#learning", label: "learning", disabled: true },
  { href: "#contact", label: "contact" },
];

export const heroStack = ["HTML", "CSS", "JavaScript", "React", "SQL", "Git"];

export const featuredProject = {
  stack: ["React", "CSS", "API"],
  github: "https://github.com/sulakova-dev/dnd-character-generator",
  demo: "https://dnd-character-generator-gules.vercel.app/",
  image: "/dnd-preview.png",
  imageAlt: "Roll for Hero preview",
};

export const projects = [
  {
    id: 0,
    titleKey: "projects.other.habitTracker.title",
    descriptionKey: "projects.other.habitTracker.description",
    stack: ["React", "CSS", "Vite"],
    github: "https://github.com/sulakova-dev/habit-tracker/tree/main",
    demo: "https://habit-tracker-app-amber-three.vercel.app/",
  },
  {
    id: 1,
    titleKey: "projects.other.eyeTracking.title",
    descriptionKey: "projects.other.eyeTracking.description",
    stack: ["HTML5", "CSS", "JS"],
    github:
      "https://github.com/sulakova-s/courses-and-practice/tree/main/JS/mini-projects/cookie-monster",
    demo: "https://courses-and-practice.vercel.app/",
  },
  {
    id: 2,
    titleKey: "projects.other.calculator.title",
    descriptionKey: "projects.other.calculator.description",
    stack: ["HTML5", "JS", "CSS"],
    github:
      "https://github.com/sulakova-s/courses-and-practice/tree/main/JS/mini-projects/calculator",
    demo: "https://courses-and-practice2.vercel.app/",
  },
];