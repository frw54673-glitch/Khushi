// Edit this file to personalise the site. Anything in [square brackets] is a placeholder.
export const profile = {
  name: "Khushi Yadav",
  initials: "KY",
  university: "JECRC University, Jaipur",
  course: "Bachelor of Business Administration",
  semester: "First Semester",
  batch: "2026 – 2029",
  city: "Jaipur, Rajasthan",
  email: "ytrishna645@gmail.com",
  phone: "+91 6398595072",
  linkedin: "https://www.linkedin.com/in/[your-profile]", // replace with your real LinkedIn URL
  resumeUrl: "/resume.pdf",
  motto: "Learn | Grow | Contribute",
  tagline: "I want to grow into a confident business professional who learns, grows and contributes to meaningful work.",
  about: [
    "I'm a motivated and enthusiastic BBA student at JECRC University, Jaipur, with strong communication, leadership and teamwork skills.",
    "I'm confident in presentations, project work and taking initiative, and I'm eager to learn from industry professionals and contribute to meaningful work. Outside class, I enjoy public speaking, business and entrepreneurship, and exploring new opportunities.",
  ],
  languages: ["Hindi (Native)", "English (Good working proficiency)"],
  interests: ["Business & Entrepreneurship", "Public Speaking", "Self-development", "Exploring new opportunities"],
};

export const achievements = [
  "District-level badminton gold medalist (2 times)",
  "Anchoring and public-speaking experience during school activities",
  "Leadership and volunteering experience in school activities",
];

export const strengths = [
  "Strong leadership and teamwork abilities",
  "Confident in communicating ideas and giving presentations",
  "Able to plan, organise and contribute effectively to project work",
  "Quick learner with a positive and responsible approach",
  "Comfortable in group discussions, activities and collaborative tasks",
];

export const education = [
  {
    period: "2026 – 2029",
    title: "Bachelor of Business Administration (BBA)",
    place: "JECRC University, Jaipur",
    note: "Pursuing — currently in the first semester.",
  },
  {
    period: "2025",
    title: "Senior Secondary (Class XII) — Arts Stream",
    place: "CBSE",
    note: "Completed with 76%.",
  },
];

export const skills = [
  { group: "Leadership", items: ["Taking initiative", "Leading school activities", "Volunteering"], status: "Core strength" },
  { group: "Communication", items: ["Presentation skills", "Public speaking & anchoring", "Group discussions"], status: "Core strength" },
  { group: "Teamwork", items: ["Collaborative tasks", "Project work", "Adaptability"], status: "Core strength" },
  { group: "Self-management", items: ["Time management", "Problem solving", "Planning & organising"], status: "Developing" },
  { group: "Business & management", items: ["Principles of management", "Business communication", "Entrepreneurship"], status: "Learning in semester 1" },
  { group: "Languages", items: ["Hindi (Native)", "English (Good working proficiency)"], status: "Spoken & written" },
];

export const projects = [
  {
    title: "[Project Title]",
    course: "[Subject / Course name]",
    summary: "[Add your first BBA assignment, case study or presentation here once it's done.]",
    tags: ["[Research]", "[Presentation]"],
  },
  {
    title: "[Project Title]",
    course: "[Subject / Course name]",
    summary: "[Add a group project or survey from this semester.]",
    tags: ["[Teamwork]"],
  },
];

export const objectives = {
  short: "To begin my professional journey through an internship where I can develop practical business skills, contribute to projects, and learn from real workplace experience.",
  long: "Fresher — seeking my first internship. I'm ready to gain industry exposure, learn from professionals and apply my communication, leadership and project skills in a real-world environment.",
  focus: ["Entrepreneurship", "Student clubs", "Global internship opportunities"],
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/education", label: "Education" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
] as const;

export function pageHead(title: string, description: string, path: string) {
  const full = `${title} — ${profile.name} · BBA, JECRC University`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: path === "/" ? "website" : "profile" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
