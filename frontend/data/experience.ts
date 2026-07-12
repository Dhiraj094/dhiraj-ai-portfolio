export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  start: string; // ISO yyyy-mm-dd
  end?: string; // undefined = present
  location: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceEntry[] = [
  {
    id: "cctech-aiml",
    company: "Centre for Computational Technologies (CCTech)",
    role: "Member of Technical Staff — AI/ML Engineer",
    start: "2025-01-01",
    location: "Pune, India",
    highlights: [
      "Architected an AI-powered 2D→3D BIM reconstruction platform that converts floor plans into structured BIM models, reducing manual modeling time by 70%.",
      "Built computer-vision pipelines using YOLO, SAM, and Detectron2 — 92% layout detection accuracy on real-world drawings.",
      "Implemented Autodesk Platform Services BIM model generation supporting RVT, IFC, and DWG outputs.",
      "Designed an asynchronous microservice architecture on FastAPI + Redis, improving processing throughput 3×.",
      "Built RAG-based AI copilots for engineering knowledge retrieval — 60% reduction in search time.",
      "Implemented 3D point-cloud classification pipelines, improving segmentation accuracy by 35%.",
      "Designed scalable data-ingestion pipelines for CAD drawings, PDFs, and raster images.",
      "Embedding-based semantic retrieval using FAISS for similarity search across the knowledge base.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "FastAPI",
      "YOLO",
      "SAM",
      "Detectron2",
      "Redis",
      "PostgreSQL",
      "FAISS",
      "Autodesk APS",
      "AWS",
      "Docker",
    ],
  },
  {
    id: "vng-asd",
    company: "VNG Technologies",
    role: "Associate Software Developer",
    start: "2023-06-01",
    end: "2024-12-31",
    location: "Pune, India",
    highlights: [
      "Developed 30+ microservices in Java + Spring Boot powering enterprise-scale applications.",
      "Optimized complex SQL queries — 30% improvement in system performance.",
      "Implemented the repository layer with Spring Boot + Hibernate for scalable data access.",
      "Wrote 200+ unit and integration tests with JUnit/Mockito, increasing code coverage to 85%.",
      "Built data preprocessing pipelines with pandas/NumPy for analytics workflows.",
      "Developed prototype ML models for classification and forecasting tasks.",
      "Integrated Python prediction APIs into backend microservices for real-time inference.",
      "Designed REST APIs for AI inference services enabling real-time predictions.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "PostgreSQL",
      "JUnit",
      "Mockito",
      "Python",
      "pandas",
      "NumPy",
    ],
  },
  {
    id: "vng-intern",
    company: "VNG Technologies",
    role: "Software Developer Intern",
    start: "2022-12-01",
    end: "2023-05-31",
    location: "Pune, India",
    highlights: [
      "Assisted backend development with Java + Spring Boot for enterprise applications.",
      "Supported database schema design and query performance optimization.",
      "Built basic ML prototypes for prediction and analytics tasks.",
      "Performed data preprocessing and feature extraction with pandas/NumPy.",
      "Participated in deployment, testing, and debugging workflows.",
    ],
    stack: ["Java", "Spring Boot", "SQL", "Python", "pandas", "NumPy"],
  },
];
