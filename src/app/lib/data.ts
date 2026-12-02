
export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink: string;
  clientLink?: string;
  serverLink?: string;
}

export const skills: SkillGroup[] = [
  {
    title: "Frontend Development",
    items: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "React.js", level: 85 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 80 },
      { name: "REST API", level: 85 },
      { name: "JWT Authentication", level: 75 },
    ],
  },
  {
    title: "Tools & Technologies",
    items: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Vercel", level: 85 },
      { name: "Better Auth", level: 75 },
      { name: "Postman", level: 80 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "news24",
    title: "NEWS 24",
    description:
      "A modern news application featuring dynamic news content and a responsive user interface.",
    image: "/images/projects/news24.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveLink: "https://news-24-gw42.vercel.app",
    clientLink: "https://github.com/halima-chowdhury-mahima",
  },
  {
    slug: "fitlog",
    title: "FitLog",
    description:
      "A fitness tracking application designed to help users manage workouts and monitor their fitness journey.",
    image: "/images/projects/fitlog.png",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    liveLink: "https://fit-log-chi.vercel.app",
    clientLink: "https://github.com/halima-chowdhury-mahima",
  },
  {
    slug: "chowdhury-law-chamber",
    title: "Chowdhury Law Chamber",
    description:
      "A professional law chamber website with a clean interface and responsive design.",
    image: "/images/projects/law-chamber.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveLink: "https://chowdhury-law-chamber.vercel.app",
    clientLink: "https://github.com/halima-chowdhury-mahima",
  },
  {
    slug: "booknook",
    title: "BookNook",
    description:
      "A library management application with book management, borrowing, returning, and authentication features.",
    image: "/images/projects/booknook.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    liveLink: "https://book-nook-client-blue.vercel.app",
    clientLink: "https://github.com/halima-chowdhury-mahima",
    serverLink: "https://book-nook-server-kappa.vercel.app",
  },
  {
    slug: "mentorlagbe",
    title: "MentorLagbe",
    description:
      "An educational platform connecting students and tutors with tuition management and subscription features.",
    image: "/images/projects/mentorlagbe.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Stripe",
    ],
    liveLink: "https://mentor-lagbe-red.vercel.app",
  },
];
