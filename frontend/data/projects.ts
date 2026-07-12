export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "AI" | "ML" | "Computer Vision" | "GenAI" | "Backend" | "Full Stack";
  stack: string[];
  metrics?: { label: string; value: string }[];
  github?: string;
  demo?: string;
  /** Drop a 16:9 hero image at /public/images/projects/<id>.svg (or .jpg) */
  image: string;
  featured?: boolean;
  year: number;

  /** Deep details — used by the project detail modal & AI Storytelling Mode. */
  details?: {
    intro: string;
    problem: string;
    architecture: string[];
    challenges: string[];
    optimization: string[];
    scaling: string[];
    results: string[];
  };
};

export const projects: Project[] = [
  {
    id: "bim-2d-to-3d",
    title: "AI-Powered 2D → 3D BIM Reconstruction",
    tagline: "Floor plans → structured BIM models, automatically",
    description:
      "End-to-end pipeline that converts DWG, PDF, and raster floor plans into structured 3D BIM models. YOLO-based detection finds walls, doors, and windows; SAM + Detectron2 handle instance segmentation and layout parsing; a geometry reconstruction engine assembles the final BIM. Deployed as cloud-native microservices.",
    category: "Computer Vision",
    stack: [
      "Python", "PyTorch", "YOLO", "SAM", "Detectron2",
      "FastAPI", "Redis", "PostgreSQL/PostGIS", "Autodesk APS",
    ],
    metrics: [
      { label: "Detection accuracy", value: "92%" },
      { label: "Modeling time saved", value: "70%" },
      { label: "Throughput", value: "3×" },
    ],
    image: "/images/projects/bim-2d-to-3d.svg",
    featured: true,
    year: 2025,
    details: {
      intro:
        "Architects and engineers spend dozens of hours per project remodeling 2D floor plans into 3D BIM. We replaced that workflow with an end-to-end AI pipeline that ingests DWG, PDF, and raster inputs and emits BIM-ready RVT, IFC, and DWG files.",
      problem:
        "Floor plans are inherently noisy: hand-stamped legends, inconsistent wall thicknesses, mixed CAD/raster sources, and tens of thousands of small fixtures (doors, windows). Manual modeling is slow and error-prone.",
      architecture: [
        "Ingestion service normalizes DWG / PDF / raster into a common pixel + vector tensor format.",
        "YOLO detector locates walls, doors, and windows as bounding boxes.",
        "SAM + Detectron2 produce clean instance masks for each detection.",
        "Geometry reconstruction engine fuses masks + scale metadata into BIM topology.",
        "Autodesk Platform Services exporter writes RVT / IFC / DWG.",
        "FastAPI web tier orchestrates async workers via Redis queues.",
      ],
      challenges: [
        "Detector + segmenter latency dominated total wall-clock time on large drawings.",
        "Aligning disparate coordinate systems across CAD vs raster inputs without losing fidelity.",
        "Edge cases in legends and dimensioning text that confused the segmenter.",
      ],
      optimization: [
        "Switched to GPU-batched inference and async fan-out — eliminated per-request cold start.",
        "Added a small layout-cleanup CNN that runs on the segmenter output before reconstruction.",
        "Cached intermediate vector representations to avoid re-OCRing the same page.",
      ],
      scaling: [
        "Decoupled web and inference workers behind a Redis queue.",
        "Horizontally scale inference workers per GPU; autoscale web tier on AWS.",
        "PostgreSQL + PostGIS stores spatial state; idempotent jobs enable safe retries.",
      ],
      results: [
        "Manual modeling time reduced by 70%.",
        "Layout detection accuracy 92% on real-world drawings.",
        "Processing throughput up 3× vs the synchronous baseline.",
      ],
    },
  },

  {
    id: "flood-resilience-copilot",
    title: "Agentic AI Co-Pilot for Flood Resilience",
    tagline: "Autodesk Forma × Google Earth Engine — geospatial AI agent",
    description:
      "Reasoning-based AI copilot that integrates Google Earth Engine with Autodesk Forma for site-level flood-risk analysis. Geospatial pipelines fuse DEM, rainfall, and land-use datasets to generate flood-risk heatmaps and runoff estimates, while the agent provides actionable site-optimization recommendations.",
    category: "GenAI",
    stack: ["Python", "LangGraph", "Google Earth Engine", "Autodesk Forma", "FastAPI", "GeoPandas", "Rasterio"],
    metrics: [
      { label: "Geospatial sources", value: "3+" },
      { label: "Analysis time", value: "Minutes" },
    ],
    image: "/images/projects/flood-resilience-copilot.svg",
    featured: true,
    year: 2025,
    details: {
      intro:
        "Site planners need flood-risk analysis early in design but the data lives in geospatial silos. This copilot makes it conversational: ask about a site, get heatmaps, runoff estimates, and concrete recommendations — back inside Autodesk Forma.",
      problem:
        "Flood modeling requires DEM, rainfall, and land-use data, plus expert judgment to combine them. Designers don't have time to become hydrologists.",
      architecture: [
        "LangGraph agent with explicit nodes for retrieve → analyze → reason → recommend.",
        "Google Earth Engine connectors fetch DEM (SRTM), rainfall (CHIRPS), and land-use (ESA WorldCover).",
        "GeoPandas / Rasterio compute slope, flow accumulation, and runoff coefficients.",
        "Autodesk Forma plugin renders heatmaps and accepts the agent's recommendations as design hints.",
      ],
      challenges: [
        "Aligning geospatial rasters with arbitrary site polygons.",
        "Keeping the agent grounded — flood claims are high-stakes and demand citations.",
        "GEE quota / rate-limit handling under concurrent users.",
      ],
      optimization: [
        "Cached tile-level GEE responses by quad-key.",
        "Verification node in the agent graph rejects answers without a supporting raster.",
      ],
      scaling: [
        "Stateless FastAPI tier behind a queue for long-running analyses.",
        "Pluggable data layer — add new sources without touching agent logic.",
      ],
      results: [
        "Site-level flood analysis in minutes, not days.",
        "Heatmaps + runoff estimates rendered directly inside Forma.",
        "Reasoning agent provides specific, source-cited recommendations.",
      ],
    },
  },

  {
    id: "sdlc-multi-agent",
    title: "AI-Driven SDLC Automation — Multi-Agent Platform",
    tagline: "Idea → PRD → architecture → code, by coordinated agents",
    description:
      "Multi-agent system that converts a user idea into PRDs, architecture diagrams, and runnable code. Reasoning-aware workflows with persistent memory and explicit tool calling; self-correcting pipelines that classify failures and auto-regenerate artifacts.",
    category: "AI",
    stack: ["Python", "LangGraph", "OpenAI", "Pydantic", "FastAPI", "PostgreSQL"],
    metrics: [
      { label: "Agent roles", value: "5+" },
      { label: "Self-correction", value: "Auto" },
    ],
    image: "/images/projects/sdlc-multi-agent.svg",
    featured: true,
    year: 2025,
    details: {
      intro:
        "Most AI 'code agents' are demos. This one is a coordinator-worker topology with strict typed state, explicit tool schemas, and a verification step after every artifact — so it actually finishes things.",
      problem:
        "Going from idea to working code requires PM, architect, and engineer skills. Each step is well-defined; chaining them reliably is the hard part.",
      architecture: [
        "Coordinator agent owns the graph; specialized worker agents (PM, Architect, Engineer, Verifier) own each artifact.",
        "Pydantic-typed state passed along the graph guarantees schema integrity.",
        "Explicit tool schemas — no free-form code execution by accident.",
        "Persistent memory in PostgreSQL; runs are resumable.",
      ],
      challenges: [
        "Free-form chains drift; verification has to be load-bearing.",
        "Failure classification (LLM error vs schema error vs business error).",
        "Avoiding infinite self-correction loops.",
      ],
      optimization: [
        "Capped re-tries per node; deterministic backoff between attempts.",
        "Streaming intermediate artifacts so users can intervene early.",
      ],
      scaling: [
        "Each worker agent is stateless; scales horizontally.",
        "Postgres-backed run table makes long jobs durable.",
      ],
      results: [
        "Working PRD → architecture → code in a single run.",
        "Self-correcting pipeline avoids dead ends without human nudging.",
      ],
    },
  },

  {
    id: "rag-engineering-copilot",
    title: "RAG Engineering Knowledge Copilot",
    tagline: "Internal copilot — 60% faster knowledge retrieval",
    description:
      "Embedding-based semantic retrieval over engineering documentation using FAISS. Ingestion pipelines normalize CAD drawings, PDFs, and raster images into chunks; the copilot streams grounded answers with citations.",
    category: "GenAI",
    stack: ["FastAPI", "FAISS", "Sentence Transformers", "PostgreSQL", "Redis"],
    metrics: [
      { label: "Search-time reduction", value: "60%" },
      { label: "Embeddings backend", value: "FAISS" },
    ],
    image: "/images/projects/rag-engineering-copilot.svg",
    year: 2025,
    details: {
      intro:
        "Engineers were burning hours digging through PDFs and CAD libraries. The copilot streams cited answers grounded in the company's own documentation.",
      problem:
        "Heterogeneous corpus (CAD, PDFs, scans) with no shared structure. Generic search wasn't enough.",
      architecture: [
        "Ingestion normalizes inputs to text + metadata chunks.",
        "Sentence-Transformers produce dense embeddings; FAISS holds the index.",
        "FastAPI streams answers with [doc N] citations.",
      ],
      challenges: [
        "Chunking heterogeneous formats without losing context.",
        "Hallucination control on technical questions.",
      ],
      optimization: [
        "Hybrid retrieval (BM25 + dense) when corpus crossed a threshold.",
        "Cross-encoder reranker on the top-K shortlist.",
      ],
      scaling: ["Index sharded by department; per-tenant FAISS files."],
      results: [
        "60% reduction in average search time.",
        "Adopted across multiple internal teams.",
      ],
    },
  },

  {
    id: "point-cloud-segmentation",
    title: "3D Point-Cloud Classification",
    tagline: "Higher-accuracy semantic segmentation for AEC scans",
    description:
      "Designed and trained 3D point-cloud classification pipelines for architectural scan data, improving segmentation accuracy by 35% over the previous baseline.",
    category: "Computer Vision",
    stack: ["PyTorch", "Open3D", "NumPy", "FastAPI"],
    metrics: [{ label: "Segmentation accuracy", value: "+35%" }],
    image: "/images/projects/point-cloud-segmentation.svg",
    year: 2025,
    details: {
      intro:
        "Point clouds from AEC scans drive downstream BIM but classifying them at scale was a bottleneck.",
      problem:
        "Imbalanced classes, noisy LIDAR, and inconsistent density across scans hurt accuracy.",
      architecture: [
        "PyTorch model with point-wise + neighbourhood features.",
        "Open3D for preprocessing, voxelization, and visualization.",
        "FastAPI inference service for batch jobs.",
      ],
      challenges: ["Domain shift across scanners.", "Class imbalance on rare features."],
      optimization: [
        "Focal loss and class-balanced sampling.",
        "Mixed-precision training for throughput.",
      ],
      scaling: ["Inference parallelized per-scan; results aggregated downstream."],
      results: ["+35% segmentation accuracy vs prior baseline."],
    },
  },

  {
    id: "spring-microservices",
    title: "Enterprise Java Microservices Suite",
    tagline: "30+ Spring Boot services · 85% coverage · 30% perf gain",
    description:
      "Production microservices powering enterprise applications at VNG Technologies. Optimized SQL queries delivered a 30% performance improvement; 200+ JUnit/Mockito tests pushed coverage to 85%. Integrated Python prediction APIs for real-time inference.",
    category: "Backend",
    stack: ["Java", "Spring Boot", "Hibernate", "PostgreSQL", "JUnit", "Mockito"],
    metrics: [
      { label: "Microservices", value: "30+" },
      { label: "Test coverage", value: "85%" },
      { label: "Perf improvement", value: "30%" },
    ],
    image: "/images/projects/spring-microservices.svg",
    year: 2024,
    details: {
      intro:
        "Production-grade Spring Boot microservices powering enterprise workloads. The foundation that made shipping AI services later straightforward.",
      problem:
        "Legacy monolith bottlenecks: slow queries, low test coverage, no real-time inference path.",
      architecture: [
        "30+ services around bounded contexts.",
        "Spring Boot + Hibernate for the data layer.",
        "Python inference services exposed via REST and integrated through internal clients.",
      ],
      challenges: [
        "Untangling shared DB schemas during the split.",
        "Bringing legacy modules under unit-test coverage.",
      ],
      optimization: [
        "Indexed and rewrote hot queries — 30% perf improvement.",
        "200+ JUnit/Mockito tests pushed coverage to 85%.",
      ],
      scaling: ["Stateless services; horizontal scaling per workload."],
      results: ["Stable production traffic, faster regression cycles, real-time AI inference path."],
    },
  },
];
