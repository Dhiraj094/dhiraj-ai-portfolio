export type ResearchPost = {
  id: string;
  title: string;
  summary: string;
  date: string; // ISO
  tags: string[];
  url?: string;
  /** Drop a 16:9 cover at /public/images/blog/<id>.jpg (or .svg) */
  cover: string;
  readingMinutes: number;
};

export const research: ResearchPost[] = [
  {
    id: "abhiruddhi-paper",
    title: "Research Paper — ABHIRUDDHI National Conference",
    summary:
      "Published and presented at the ABHIRUDDHI national conference. Contribution to the technical proceedings on applied AI / engineering.",
    date: "2023-03-15",
    tags: ["Research", "Conference", "AI"],
    cover: "/images/blog/abhiruddhi-paper.svg",
    readingMinutes: 8,
  },
  {
    id: "yolo-sam-bim",
    title: "From floor plans to BIM with YOLO + SAM",
    summary:
      "How a layered detection-then-segmentation pipeline (YOLO → SAM → Detectron2) produces clean instance masks of walls, doors, and windows good enough to drive geometry reconstruction.",
    date: "2025-04-10",
    tags: ["Computer Vision", "BIM", "Segmentation"],
    cover: "/images/blog/yolo-sam-bim.svg",
    readingMinutes: 12,
  },
  {
    id: "agentic-flood",
    title: "Agentic AI for flood resilience",
    summary:
      "Wiring Google Earth Engine into Autodesk Forma via a reasoning-based agent. DEM + rainfall + land-use → flood-risk heatmaps and concrete site recommendations.",
    date: "2025-06-21",
    tags: ["Agents", "GeoAI", "LangGraph"],
    cover: "/images/blog/agentic-flood.svg",
    readingMinutes: 10,
  },
];
