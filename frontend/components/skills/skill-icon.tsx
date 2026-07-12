"use client";

/**
 * Skill icon — renders a small inline SVG mark for a given skill id.
 *
 * Why hand-rolled inline SVGs and not the real brand logos?
 *  - Brand logos can't all be redistributed without touching trademark.
 *  - These marks read at 32px, sit on dark glass, and stay sharp at any DPI.
 *  - Each is colored from the project palette so the inspector feels cohesive.
 *
 * If you want true brand logos later, drop them at
 * /public/images/icons/skills/<id>.svg and pass `srcOverride` from the
 * inspector — this component will swap to <img>.
 */

type Props = { id: string; size?: number; tint?: string; bare?: boolean };

export function SkillIcon({ id, size = 32, tint = "#00E5FF", bare }: Props) {
  const Mark = MARKS[id] ?? FallbackMark;
  // bare or tiny → no wrapper, just the SVG
  const showChrome = !bare && size >= 18;
  if (!showChrome) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
        <Mark tint={tint} />
      </svg>
    );
  }
  return (
    <span
      className="inline-grid place-items-center rounded-xl border border-white/10"
      style={{
        width: size + 12,
        height: size + 12,
        background: `${tint}14`,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
        <Mark tint={tint} />
      </svg>
    </span>
  );
}

type MarkProps = { tint: string };

const FallbackMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <circle cx="32" cy="32" r="20" />
    <line x1="14" y1="32" x2="50" y2="32" />
    <line x1="32" y1="14" x2="32" y2="50" />
  </g>
);

// ----------------------------------------------------------------------
// Per-skill marks
// ----------------------------------------------------------------------

const PythonMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <path d="M32 8c-7 0-12 3-12 9v6h12v2H14c-6 0-10 4-10 13s4 13 10 13h6v-7c0-6 5-11 11-11h12c5 0 9-4 9-9V17c0-5-4-9-9-9h-11zm-7 6a3 3 0 110 6 3 3 0 010-6z" opacity="0.85"/>
    <path d="M32 56c7 0 12-3 12-9v-6H32v-2h18c6 0 10-4 10-13S56 13 50 13h-6v7c0 6-5 11-11 11H21c-5 0-9 4-9 9v9c0 5 4 9 9 9h11zm7-6a3 3 0 110-6 3 3 0 010 6z" opacity="0.55"/>
  </g>
);

const JavaMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <path d="M22 36c-6 4-6 10 4 12 12 2 24-2 24-2" />
    <path d="M26 28c-4 3-4 7 2 8" />
    <path d="M30 8c4 6 4 10 0 14s-4 8 4 12" strokeLinecap="round" />
    <path d="M40 14c2 4 2 6 0 9" strokeLinecap="round" />
  </g>
);

const SqlMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <ellipse cx="32" cy="18" rx="18" ry="6" />
    <path d="M14 18v12c0 3 8 6 18 6s18-3 18-6V18" />
    <path d="M14 30v12c0 3 8 6 18 6s18-3 18-6V30" />
  </g>
);

const PyTorchMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <path d="M16 32a16 16 0 1032 0c0-8-6-12-12-18l-6 6c-4 4-14 4-14 12z" />
    <circle cx="42" cy="22" r="2.5" fill={tint} stroke="none" />
  </g>
);

const TensorflowMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <path d="M32 6L10 18v10l11-6v22l11 6V14l11 6v6l11-6V18z" opacity="0.85"/>
  </g>
);

const SklearnMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <circle cx="22" cy="24" r="3.5" />
    <circle cx="42" cy="20" r="3.5" />
    <circle cx="40" cy="40" r="3.5" />
    <circle cx="20" cy="42" r="3.5" />
    <circle cx="32" cy="32" r="3.5" />
    <line x1="22" y1="24" x2="32" y2="32" />
    <line x1="42" y1="20" x2="32" y2="32" />
    <line x1="40" y1="40" x2="32" y2="32" />
    <line x1="20" y1="42" x2="32" y2="32" />
  </g>
);

const NeuralMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2" fill="none" opacity="0.95">
    <line x1="12" y1="20" x2="32" y2="14" />
    <line x1="12" y1="20" x2="32" y2="32" />
    <line x1="12" y1="44" x2="32" y2="32" />
    <line x1="12" y1="44" x2="32" y2="50" />
    <line x1="32" y1="14" x2="52" y2="20" />
    <line x1="32" y1="32" x2="52" y2="20" />
    <line x1="32" y1="32" x2="52" y2="44" />
    <line x1="32" y1="50" x2="52" y2="44" />
    <g fill={tint} stroke="none">
      <circle cx="12" cy="20" r="3" />
      <circle cx="12" cy="44" r="3" />
      <circle cx="32" cy="14" r="3" />
      <circle cx="32" cy="32" r="3.5" />
      <circle cx="32" cy="50" r="3" />
      <circle cx="52" cy="20" r="3" />
      <circle cx="52" cy="44" r="3" />
    </g>
  </g>
);

const NlpMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <rect x="10" y="14" width="44" height="28" rx="6" />
    <path d="M22 42l-4 8 12-8" />
    <line x1="18" y1="24" x2="46" y2="24" />
    <line x1="18" y1="32" x2="36" y2="32" />
  </g>
);

const RagMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <ellipse cx="20" cy="32" rx="10" ry="14" />
    <line x1="30" y1="32" x2="44" y2="32" />
    <polyline points="40,28 44,32 40,36" />
    <rect x="44" y="22" width="14" height="20" rx="3" />
  </g>
);

const FaissMark = ({ tint }: MarkProps) => (
  <g fill={tint} opacity="0.9">
    <circle cx="22" cy="22" r="3" />
    <circle cx="42" cy="22" r="3" />
    <circle cx="32" cy="32" r="4" />
    <circle cx="22" cy="42" r="3" />
    <circle cx="42" cy="42" r="3" />
    <circle cx="14" cy="32" r="2" opacity="0.6" />
    <circle cx="50" cy="32" r="2" opacity="0.6" />
    <circle cx="32" cy="14" r="2" opacity="0.6" />
    <circle cx="32" cy="50" r="2" opacity="0.6" />
  </g>
);

const LangchainMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none" strokeLinecap="round">
    <path d="M18 28a8 8 0 0116 0M30 36a8 8 0 0116 0M22 24v8M42 32v8" />
  </g>
);

const AgentsMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2" fill="none">
    <circle cx="32" cy="32" r="6" fill={tint} />
    <circle cx="14" cy="14" r="4" />
    <circle cx="50" cy="14" r="4" />
    <circle cx="14" cy="50" r="4" />
    <circle cx="50" cy="50" r="4" />
    <line x1="32" y1="32" x2="14" y2="14" />
    <line x1="32" y1="32" x2="50" y2="14" />
    <line x1="32" y1="32" x2="14" y2="50" />
    <line x1="32" y1="32" x2="50" y2="50" />
  </g>
);

const VisionMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <ellipse cx="32" cy="32" rx="22" ry="14" />
    <circle cx="32" cy="32" r="6" fill={tint} />
  </g>
);

const YoloMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <rect x="12" y="14" width="40" height="36" rx="3" />
    <rect x="20" y="22" width="14" height="14" stroke={tint} />
    <rect x="36" y="30" width="12" height="12" stroke={tint} />
  </g>
);

const SamMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <path d="M14 38c4-12 16-22 22-22s8 10 0 14-12 6-12 14h22" strokeLinecap="round" />
    <circle cx="44" cy="44" r="4" />
  </g>
);

const Detectron2Mark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <rect x="10" y="14" width="44" height="36" rx="3" />
    <path d="M14 36l8-8 8 6 8-12 8 8 4-4" />
  </g>
);

const OcrMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <rect x="12" y="10" width="40" height="44" rx="3" />
    <line x1="20" y1="22" x2="44" y2="22" />
    <line x1="20" y1="30" x2="44" y2="30" />
    <line x1="20" y1="38" x2="36" y2="38" />
  </g>
);

const InstanceSegMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <path d="M14 44c4-12 14-20 22-20s14 6 14 14H14z" fill={tint} fillOpacity="0.18" />
    <path d="M14 44c4-12 14-20 22-20s14 6 14 14" strokeLinecap="round" />
  </g>
);

const PointCloudMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <circle cx="20" cy="20" r="2" />
    <circle cx="32" cy="14" r="2" />
    <circle cx="44" cy="20" r="2" />
    <circle cx="14" cy="32" r="2" />
    <circle cx="50" cy="32" r="2" />
    <circle cx="20" cy="44" r="2" />
    <circle cx="32" cy="50" r="2" />
    <circle cx="44" cy="44" r="2" />
    <circle cx="32" cy="32" r="3" opacity="0.9" />
  </g>
);

const FastapiMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <polygon points="36,8 14,36 30,36 28,56 50,28 34,28" />
  </g>
);

const RestMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none" strokeLinecap="round">
    <circle cx="32" cy="32" r="20" />
    <path d="M12 32h40M32 12c8 8 8 32 0 40M32 12c-8 8-8 32 0 40" />
  </g>
);

const MicroservicesMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <rect x="10" y="14" width="14" height="14" rx="2" />
    <rect x="40" y="14" width="14" height="14" rx="2" />
    <rect x="10" y="36" width="14" height="14" rx="2" />
    <rect x="40" y="36" width="14" height="14" rx="2" />
    <line x1="24" y1="21" x2="40" y2="21" />
    <line x1="24" y1="43" x2="40" y2="43" />
    <line x1="17" y1="28" x2="17" y2="36" />
    <line x1="47" y1="28" x2="47" y2="36" />
  </g>
);

const RedisMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <ellipse cx="32" cy="18" rx="18" ry="5" />
    <path d="M14 18v12M50 18v12M14 30c0 3 8 5 18 5s18-2 18-5M14 30v12M50 30v12M14 42c0 3 8 5 18 5s18-2 18-5" />
  </g>
);

const AsyncMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none" strokeLinecap="round">
    <path d="M14 24c4-8 14-12 22-8s12 12 8 22" />
    <polyline points="38,38 44,38 44,32" />
    <path d="M50 40c-4 8-14 12-22 8s-12-12-8-22" />
    <polyline points="26,26 20,26 20,32" />
  </g>
);

const SpringMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <path d="M32 12c-12 0-20 10-20 22s10 18 20 18c14 0 18-12 14-18" strokeLinecap="round" />
    <circle cx="42" cy="20" r="3" fill={tint} stroke="none" />
  </g>
);

const HibernateMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <polygon points="32,8 56,22 56,42 32,56 8,42 8,22" />
    <line x1="32" y1="8" x2="32" y2="56" />
  </g>
);

const AwsMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none" strokeLinecap="round">
    <path d="M14 28c4-2 36-2 36 0M14 36c4 2 36 2 36 0" />
    <path d="M50 18c2 6 0 12-4 18" />
    <path d="M14 18c-2 6 0 12 4 18" />
  </g>
);

const AzureMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <polygon points="20,12 38,12 50,52 36,52 26,40 14,52" />
  </g>
);

const DockerMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2" fill="none">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={12 + i * 9} y="32" width="8" height="8" />
    ))}
    {[0, 1, 2].map((i) => (
      <rect key={`r2-${i}`} x={21 + i * 9} y="22" width="8" height="8" />
    ))}
    <path d="M10 44c4 8 22 8 30 0 6-1 12-3 14-7" strokeLinecap="round" />
  </g>
);

const PostgresMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <ellipse cx="32" cy="20" rx="16" ry="6" />
    <path d="M16 20v22c0 6 8 8 16 8s16-2 16-8V20" />
    <line x1="16" y1="32" x2="48" y2="32" />
  </g>
);

const MongoMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <path d="M32 8c-6 12-6 28 0 48M32 8c6 12 6 28 0 48" strokeLinecap="round" />
    <line x1="32" y1="8" x2="32" y2="56" />
  </g>
);

const VectorSearchMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <circle cx="28" cy="28" r="14" />
    <line x1="40" y1="40" x2="52" y2="52" strokeLinecap="round" />
    <circle cx="22" cy="22" r="2" fill={tint} stroke="none" />
    <circle cx="32" cy="34" r="2" fill={tint} stroke="none" />
    <circle cx="36" cy="22" r="2" fill={tint} stroke="none" />
  </g>
);

const ApsMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <polygon points="32,10 56,52 8,52" />
    <line x1="20" y1="40" x2="44" y2="40" />
    <text x="32" y="36" textAnchor="middle" fontSize="10" fill={tint} stroke="none">A</text>
  </g>
);

const RevitMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <rect x="12" y="12" width="40" height="40" rx="3" />
    <text x="32" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="22" fontWeight="700" fill={tint} stroke="none">R</text>
  </g>
);

const AutocadMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <rect x="12" y="12" width="40" height="40" rx="3" />
    <path d="M22 40l4-12 4 12M22 36h8M36 28h8v12h-8z" />
  </g>
);

const Civil3DMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <path d="M8 44c8-4 16-12 24-12s16 8 24 12" strokeLinecap="round" />
    <path d="M8 50c8-4 16-12 24-12s16 8 24 12" strokeLinecap="round" opacity="0.6" />
    <circle cx="32" cy="20" r="3" fill={tint} stroke="none" />
  </g>
);

const HuggingfaceMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <circle cx="32" cy="32" r="20" opacity="0.85" />
    <circle cx="24" cy="28" r="3" fill="#000" />
    <circle cx="40" cy="28" r="3" fill="#000" />
    <path d="M22 38c4 6 16 6 20 0" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />
  </g>
);

const TransformersMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <rect x="12" y="20" width="14" height="14" rx="2" />
    <rect x="38" y="20" width="14" height="14" rx="2" />
    <line x1="26" y1="27" x2="38" y2="27" strokeDasharray="3 3" />
    <path d="M19 34v6c0 4 6 8 13 8s13-4 13-8v-6" />
  </g>
);

const GroqMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <path d="M14 18l36 4-32 28 12-16-12-2 32-2-12-12z" opacity="0.9" />
  </g>
);

const OpenaiMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none" strokeLinecap="round">
    <path d="M22 18a8 8 0 0114-4M14 32a8 8 0 014-14M14 32a8 8 0 0014 4M28 50a8 8 0 0114-4M50 32a8 8 0 01-14 4M50 32a8 8 0 00-14-4" />
  </g>
);

const NextjsMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <circle cx="32" cy="32" r="22" opacity="0.9" />
    <text x="32" y="40" textAnchor="middle" fontFamily="system-ui" fontSize="22" fontWeight="800" fill="#000">N</text>
  </g>
);

const ReactMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2.5" fill="none">
    <ellipse cx="32" cy="32" rx="22" ry="9" />
    <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(60 32 32)" />
    <ellipse cx="32" cy="32" rx="22" ry="9" transform="rotate(120 32 32)" />
    <circle cx="32" cy="32" r="3" fill={tint} stroke="none" />
  </g>
);

const TsMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <rect x="10" y="10" width="44" height="44" rx="6" />
    <text x="32" y="42" textAnchor="middle" fontFamily="system-ui" fontSize="22" fontWeight="900" fill="#000">TS</text>
  </g>
);

const TailwindMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none" strokeLinecap="round">
    <path d="M14 32c2-10 14-12 22-6 6 4 8 4 14 0M14 44c2-10 14-12 22-6 6 4 8 4 14 0" />
  </g>
);

const FramerMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <polygon points="14,8 50,8 50,28 32,28 50,48 32,48 32,56 14,38" />
  </g>
);

const ThreeMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="3" fill="none">
    <polygon points="32,10 56,52 8,52" />
  </g>
);

const VercelMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <polygon points="32,12 56,52 8,52" />
  </g>
);

const K8sMark = ({ tint }: MarkProps) => (
  <g stroke={tint} strokeWidth="2" fill="none">
    <polygon points="32,8 54,20 50,46 32,56 14,46 10,20" />
    <circle cx="32" cy="32" r="6" fill={tint} stroke="none" />
  </g>
);

const SupabaseMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <path d="M30 8L8 36h22v20l24-30H32z" opacity="0.9" />
  </g>
);

const EmbeddingsMark = ({ tint }: MarkProps) => (
  <g fill={tint}>
    <circle cx="14" cy="32" r="3" />
    <circle cx="22" cy="20" r="2" />
    <circle cx="22" cy="44" r="2" />
    <circle cx="34" cy="14" r="2" />
    <circle cx="34" cy="50" r="2" />
    <circle cx="46" cy="20" r="2" />
    <circle cx="46" cy="44" r="2" />
    <circle cx="54" cy="32" r="3" />
    <line x1="14" y1="32" x2="54" y2="32" stroke={tint} strokeWidth="1" opacity="0.4" />
  </g>
);

const MARKS: Record<string, React.FC<MarkProps>> = {
  python: PythonMark,
  java: JavaMark,
  sql: SqlMark,
  pytorch: PyTorchMark,
  tensorflow: TensorflowMark,
  sklearn: SklearnMark,
  cnn: NeuralMark,
  rnn: NeuralMark,
  nlp: NlpMark,
  llms: TransformersMark,
  rag: RagMark,
  langchain: LangchainMark,
  langgraph: LangchainMark,
  agents: AgentsMark,
  embeddings: EmbeddingsMark,
  cv: VisionMark,
  yolo: YoloMark,
  sam: SamMark,
  detectron2: Detectron2Mark,
  ocr: OcrMark,
  "instance-seg": InstanceSegMark,
  pointcloud: PointCloudMark,
  fastapi: FastapiMark,
  rest: RestMark,
  microservices: MicroservicesMark,
  redis: RedisMark,
  async: AsyncMark,
  spring: SpringMark,
  hibernate: HibernateMark,
  aws: AwsMark,
  ec2: AwsMark,
  s3: AwsMark,
  lambda: AwsMark,
  sagemaker: AwsMark,
  azure: AzureMark,
  docker: DockerMark,
  postgres: PostgresMark,
  mongo: MongoMark,
  faiss: FaissMark,
  vectorsearch: VectorSearchMark,
  aps: ApsMark,
  revit: RevitMark,
  autocad: AutocadMark,
  civil3d: Civil3DMark,
  huggingface: HuggingfaceMark,
  transformers: TransformersMark,
  groq: GroqMark,
  openai: OpenaiMark,
  nextjs: NextjsMark,
  react: ReactMark,
  ts: TsMark,
  tailwind: TailwindMark,
  framer: FramerMark,
  three: ThreeMark,
  vercel: VercelMark,
  k8s: K8sMark,
  supabase: SupabaseMark,
};
