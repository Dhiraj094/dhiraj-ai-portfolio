export type Skill = {
  id: string;
  name: string;
  cluster: "AI/ML" | "GenAI" | "Vision" | "Backend" | "Cloud" | "Data" | "BIM";
  /** 0-1 — drives node size in the constellation, not a progress bar */
  weight: number;
  related?: string[]; // ids of related skills (drives the graph edges)
  projectIds?: string[]; // links to projects
  details?: string;
};

export const skills: Skill[] = [
  // -------- Programming (root) --------
  { id: "python", name: "Python", cluster: "Backend", weight: 1, related: ["pytorch", "fastapi", "tensorflow"] },
  { id: "java", name: "Java", cluster: "Backend", weight: 0.85, related: ["spring", "hibernate"], projectIds: ["spring-microservices"] },
  { id: "sql", name: "SQL", cluster: "Data", weight: 0.85, related: ["postgres", "java"] },

  // -------- AI/ML core --------
  { id: "pytorch", name: "PyTorch", cluster: "AI/ML", weight: 0.95, related: ["python", "cnn", "rnn"], projectIds: ["bim-2d-to-3d", "point-cloud-segmentation"] },
  { id: "tensorflow", name: "TensorFlow", cluster: "AI/ML", weight: 0.75, related: ["python"] },
  { id: "sklearn", name: "scikit-learn", cluster: "AI/ML", weight: 0.7, related: ["python"] },
  { id: "cnn", name: "CNN", cluster: "AI/ML", weight: 0.85, related: ["pytorch", "cv"] },
  { id: "rnn", name: "RNN", cluster: "AI/ML", weight: 0.7, related: ["pytorch"] },
  { id: "nlp", name: "NLP", cluster: "AI/ML", weight: 0.8, related: ["llms", "embeddings"] },

  // -------- Generative AI --------
  { id: "llms", name: "LLMs", cluster: "GenAI", weight: 0.95, related: ["rag", "agents"] },
  { id: "rag", name: "RAG", cluster: "GenAI", weight: 0.95, related: ["faiss", "langchain", "embeddings"], projectIds: ["rag-engineering-copilot"] },
  { id: "langchain", name: "LangChain", cluster: "GenAI", weight: 0.85, related: ["rag", "agents"] },
  { id: "langgraph", name: "LangGraph", cluster: "GenAI", weight: 0.85, related: ["agents", "langchain"], projectIds: ["sdlc-multi-agent", "flood-resilience-copilot"] },
  { id: "agents", name: "Multi-Agent Systems", cluster: "GenAI", weight: 0.95, related: ["langgraph"], projectIds: ["sdlc-multi-agent", "flood-resilience-copilot"] },
  { id: "embeddings", name: "Embeddings", cluster: "GenAI", weight: 0.85, related: ["faiss", "rag", "nlp"] },

  // -------- Computer Vision --------
  { id: "cv", name: "Computer Vision", cluster: "Vision", weight: 0.95, related: ["pytorch", "yolo", "sam", "detectron2"], projectIds: ["bim-2d-to-3d"] },
  { id: "yolo", name: "YOLO", cluster: "Vision", weight: 0.9, related: ["cv"], projectIds: ["bim-2d-to-3d"] },
  { id: "sam", name: "SAM", cluster: "Vision", weight: 0.85, related: ["cv", "detectron2"], projectIds: ["bim-2d-to-3d"] },
  { id: "detectron2", name: "Detectron2", cluster: "Vision", weight: 0.85, related: ["cv", "sam"], projectIds: ["bim-2d-to-3d"] },
  { id: "ocr", name: "OCR", cluster: "Vision", weight: 0.75, related: ["cv"] },
  { id: "instance-seg", name: "Instance Segmentation", cluster: "Vision", weight: 0.85, related: ["sam", "detectron2"] },
  { id: "pointcloud", name: "3D Point Clouds", cluster: "Vision", weight: 0.8, related: ["pytorch"], projectIds: ["point-cloud-segmentation"] },

  // -------- Backend --------
  { id: "fastapi", name: "FastAPI", cluster: "Backend", weight: 0.95, related: ["python", "rest", "redis"] },
  { id: "rest", name: "REST APIs", cluster: "Backend", weight: 0.85, related: ["fastapi", "spring"] },
  { id: "microservices", name: "Microservices", cluster: "Backend", weight: 0.85, related: ["fastapi", "spring", "redis"] },
  { id: "redis", name: "Redis", cluster: "Backend", weight: 0.8, related: ["fastapi", "microservices"] },
  { id: "async", name: "Async Workers", cluster: "Backend", weight: 0.75, related: ["fastapi", "redis"] },
  { id: "spring", name: "Spring Boot", cluster: "Backend", weight: 0.85, related: ["java", "hibernate"], projectIds: ["spring-microservices"] },
  { id: "hibernate", name: "Hibernate", cluster: "Backend", weight: 0.7, related: ["spring", "sql"] },

  // -------- Cloud --------
  { id: "aws", name: "AWS", cluster: "Cloud", weight: 0.85, related: ["docker", "ec2", "s3", "lambda", "sagemaker"] },
  { id: "ec2", name: "EC2", cluster: "Cloud", weight: 0.7, related: ["aws"] },
  { id: "s3", name: "S3", cluster: "Cloud", weight: 0.75, related: ["aws"] },
  { id: "lambda", name: "Lambda", cluster: "Cloud", weight: 0.7, related: ["aws"] },
  { id: "sagemaker", name: "SageMaker", cluster: "Cloud", weight: 0.7, related: ["aws"] },
  { id: "azure", name: "Azure", cluster: "Cloud", weight: 0.7, related: ["docker"] },
  { id: "docker", name: "Docker", cluster: "Cloud", weight: 0.85, related: ["aws", "azure"] },

  // -------- Databases / Search --------
  { id: "postgres", name: "PostgreSQL", cluster: "Data", weight: 0.85, related: ["sql"] },
  { id: "mongo", name: "MongoDB", cluster: "Data", weight: 0.7 },
  { id: "faiss", name: "FAISS", cluster: "Data", weight: 0.95, related: ["embeddings", "rag"], projectIds: ["rag-engineering-copilot"] },
  { id: "vectorsearch", name: "Vector Search", cluster: "Data", weight: 0.85, related: ["faiss", "embeddings"] },

  // -------- BIM / CAD --------
  { id: "aps", name: "Autodesk APS", cluster: "BIM", weight: 0.9, related: ["revit", "autocad", "civil3d"], projectIds: ["bim-2d-to-3d", "flood-resilience-copilot"] },
  { id: "revit", name: "Revit IO", cluster: "BIM", weight: 0.8, related: ["aps"] },
  { id: "autocad", name: "AutoCAD IO", cluster: "BIM", weight: 0.8, related: ["aps"] },
  { id: "civil3d", name: "Civil3D", cluster: "BIM", weight: 0.7, related: ["aps"] },
];
