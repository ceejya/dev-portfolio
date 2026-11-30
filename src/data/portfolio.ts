export const profile = {
  name: "John Ojasanya",
  title: "Software Engineer",
  email: "johnojasanya57@gmail.com",
  github: "https://github.com/ceejya",
  linkedin: "https://www.linkedin.com/in/john-ojasanya-573438277/",
  education: {
    institution: "Chrisland University",
    program: "Software Engineering",
  },
};

export const biography = [
  "I'm a software engineer with a passion for building useful digital experiences and exploring how technology can solve real-world problems.",
  "I'm naturally curious and inquisitive, always interested in discovering emerging technologies, exploring new ideas and keeping up with the latest developments in tech.",
  "Beyond coding, I enjoy watching movies, solving puzzles and playing with Rubik's cubes. I believe curiosity, continuous learning and the willingness to explore new things are important parts of becoming a better engineer.",
];

export const experience = [
  {
    company: "Keloks Technologies",
    role: "Software Engineer",
    type: "SIWES Internship",
    period: "April — September 2026",
  },
];

export type Project = {
  number: string;
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Nylon Factory Website",
    slug: "nylon-factory",
    description:
      "A website for a nylon manufacturing business to present its products and services and help potential customers make enquiries and request quotations.",
    technologies: ["Next.js", "React", "MongoDB"],
    image: "/projects/nylon-factory.jpg",
    imageAlt: "Screenshot preview of the Nylon Factory Website",
    liveUrl: "https://oluwakamipowerpolyventures.com",
    featured: true,
  },
  {
    number: "02",
    title: "Hairstylist Website",
    slug: "hairstylist",
    description:
      "A website for a hairstylist to showcase the business and give customers an online appointment booking experience.",
    technologies: ["HTML", "JavaScript", "Tailwind CSS"],
    image: "/projects/hairstylist.jpg",
    imageAlt: "Screenshot preview of the Hairstylist Website",
    liveUrl: "https://hair-salon-website-blond.vercel.app/",
    featured: false,
  },
  {
    number: "03",
    title: "StoreCraft",
    slug: "storecraft",
    description:
      "A MERN stack e-commerce project focused on building an online shopping experience.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    image: "/projects/storecraft.jpg",
    imageAlt: "Screenshot preview of the StoreCraft e-commerce project",
    githubUrl: "https://github.com/ceejya/StoreCraft",
    featured: false,
  },
  {
    number: "04",
    title: "AEI Foundation Website",
    slug: "aei-foundation",
    description:
      "A website for an organisation supporting students through ICT education and digital skills development.",
    technologies: ["Next.js"],
    image: "/projects/aei-foundation.jpg",
    imageAlt: "Screenshot preview of the AEI Foundation Website",
    liveUrl: "https://aeifoundation.org",
    featured: true,
  },
];

export const skills = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"] },
  { category: "Backend", items: ["Node.js", "Express.js"] },
  { category: "Database", items: ["MongoDB", "PostgreSQL"] },
];

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
