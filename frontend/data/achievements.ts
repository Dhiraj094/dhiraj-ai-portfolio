export type Achievement = {
  id: string;
  title: string;
  description: string;
  year: number;
  metric?: { label: string; value: string };
  category: "production" | "research" | "competition" | "certification";
};

export const achievements: Achievement[] = [
  {
    id: "sih-finalist",
    title: "Smart India Hackathon — Finalist",
    description:
      "National-level finalist at India's flagship innovation hackathon. Built a working prototype under intense time pressure and presented to a panel of industry judges.",
    year: 2022,
    metric: { label: "Stage", value: "Finalist" },
    category: "competition",
  },
  {
    id: "abhiruddhi-paper",
    title: "Published Research Paper — ABHIRUDDHI National Conference",
    description:
      "Authored and presented a research paper at the ABHIRUDDHI national conference, contributing to the technical proceedings.",
    year: 2023,
    metric: { label: "Venue", value: "National" },
    category: "research",
  },
  {
    id: "autodesk-ai",
    title: "Autodesk AI Essentials — Training Completed",
    description:
      "Completed Autodesk's AI Essentials training, covering AI fundamentals applied to AEC and Autodesk Platform Services.",
    year: 2025,
    metric: { label: "Program", value: "AI Essentials" },
    category: "certification",
  },
  {
    id: "java-cert",
    title: "Java Programming — Certification",
    description:
      "Formal certification covering core Java, OOP, collections, concurrency, and JVM fundamentals — the foundation behind 30+ Spring Boot microservices shipped at VNG.",
    year: 2023,
    metric: { label: "Stack", value: "Java + Spring" },
    category: "certification",
  },
  {
    id: "bim-2d3d-prod",
    title: "Shipped AI 2D→3D BIM Reconstruction (production)",
    description:
      "Took the BIM reconstruction platform from research to production: YOLO + SAM + Detectron2 vision stack, geometry reconstruction engine, and Autodesk APS outputs (RVT/IFC/DWG).",
    year: 2025,
    metric: { label: "Modeling time saved", value: "70%" },
    category: "production",
  },
  {
    id: "rag-copilot-prod",
    title: "RAG Engineering Copilot (production)",
    description:
      "Embedding-based semantic retrieval over engineering documentation using FAISS — adopted internally and reduced search time by 60%.",
    year: 2025,
    metric: { label: "Search time saved", value: "60%" },
    category: "production",
  },
];
