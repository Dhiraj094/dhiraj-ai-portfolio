export const profile = {
  name: "Dhiraj Dabhade",
  title: "AI/ML Engineer",
  tagline:
    "Computer Vision · Generative AI · BIM Automation · Multi-Agent Systems",
  email: "dhirajnic6@gmail.com",
  phone: "+91 77690 91412",
  location: "Pune, Maharashtra, India",
  bio: `AI/ML Engineer specializing in Computer Vision, Generative AI, and BIM
automation. I build production-scale AI pipelines — 2D-to-3D reconstruction,
RAG-based copilots, multi-agent systems — and ship them as scalable
microservices on AWS / Azure. Previously a backend engineer on Java +
Spring Boot enterprise systems, so I know how to make AI services
production-ready, not just demos.`,

  // ----- Basic details (rendered as a LinkedIn-style profile card) -----
  basics: {
    role: "Member of Technical Staff — AI/ML Engineer",
    company: "Centre for Computational Technologies (CCTech)",
    yearsExperience: 3,
    languages: ["English", "Hindi", "Marathi"],
    openTo: [
      "AI Engineering roles",
      "Computer Vision research",
      "GenAI / RAG consulting",
    ],
    education: [
      {
        degree: "B.Tech, Computer Science",
        school: "MIT ADT University, Pune",
        year: "2019 – 2023",
      },
    ],
    focusAreas: [
      "Computer Vision (YOLO · SAM · Detectron2)",
      "Generative AI (LLMs · RAG · LangGraph)",
      "Multi-Agent Systems",
      "2D → 3D BIM Reconstruction",
      "FastAPI Microservices",
      "Vector Search (FAISS · pgvector)",
    ],
    quickStats: [
      { label: "Modeling time saved", value: "70%" },
      { label: "Layout detection accuracy", value: "92%" },
      { label: "Microservice throughput", value: "3×" },
      { label: "Search-time reduction", value: "60%" },
    ],
  },

  socials: {
    github: "https://github.com/dhirajdabhade",
    linkedin: "https://linkedin.com/in/dhirajdabhade",
    twitter: "https://x.com/dhirajdabhade",
  },
  // Drop a real headshot at /public/images/profile/avatar.jpg
  avatar: "/images/profile/avatar.jpg",
  resumeUrl: "/resume/dhiraj-dabhade.pdf",
} as const;
