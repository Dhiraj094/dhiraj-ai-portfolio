"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { skills, type Skill } from "@/data/skills";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SkillIcon } from "./skill-icon";

/**
 * Skill constellation — non-overlapping deterministic layout.
 *
 * Strategy:
 *   1. Group skills by cluster.
 *   2. Each cluster gets a fixed center on a large outer circle.
 *   3. Within a cluster, skills are placed on 1 OR 2 concentric rings —
 *      we move to a second ring once a single ring would force angular
 *      gaps below `MIN_ANGULAR_GAP`. This is what kills overlap on
 *      busy clusters (Backend / Vision / GenAI).
 *   4. Labels render only when a node is hovered — keeps the chart calm
 *      and means short and long names never collide.
 */

type Node = Skill & { x: number; y: number; r: number };

const CLUSTER_ORDER: Skill["cluster"][] = [
  "AI/ML", "GenAI", "Vision", "Backend", "Cloud", "Data", "BIM",
];

const CLUSTER_COLORS: Record<Skill["cluster"], string> = {
  "AI/ML": "#00E5FF",
  GenAI: "#7C3AED",
  Vision: "#D946EF",
  Backend: "#10B981",
  Cloud: "#60A5FA",
  Data: "#F472B6",
  BIM: "#F59E0B",
};

const W = 1200;
const H = 940;
const CX = W / 2;
const CY = H / 2;
const CLUSTER_RADIUS = 320;
const RING_INNER = 78;
const RING_OUTER = 132;
const MIN_ANGULAR_GAP = (Math.PI * 2) / 9; // ≥ 9 evenly-spaced max per ring

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function layout(allSkills: Skill[]): Node[] {
  const byCluster = new Map<Skill["cluster"], Skill[]>();
  for (const s of allSkills) {
    if (!byCluster.has(s.cluster)) byCluster.set(s.cluster, []);
    byCluster.get(s.cluster)!.push(s);
  }

  const out: Node[] = [];
  CLUSTER_ORDER.forEach((cluster, ci) => {
    const list = (byCluster.get(cluster) ?? []).sort((a, b) => b.weight - a.weight);
    if (list.length === 0) return;

    const cAngle = (ci / CLUSTER_ORDER.length) * Math.PI * 2 - Math.PI / 2;
    const cx = CX + Math.cos(cAngle) * CLUSTER_RADIUS;
    const cy = CY + Math.sin(cAngle) * CLUSTER_RADIUS;

    const useTwoRings = list.length > 6;
    const innerCount = useTwoRings ? Math.ceil(list.length * 0.45) : list.length;

    list.forEach((s, i) => {
      const onInner = i < innerCount;
      const ringList = onInner ? list.slice(0, innerCount) : list.slice(innerCount);
      const idx = onInner ? i : i - innerCount;
      const n = Math.max(ringList.length, 3);
      const step = Math.max(MIN_ANGULAR_GAP, (Math.PI * 2) / n);
      const a = idx * step - Math.PI / 2 + (onInner ? 0 : step / 2);
      const ring = onInner ? RING_INNER : RING_OUTER;
      const x = cx + Math.cos(a) * ring;
      const y = cy + Math.sin(a) * ring;
      out.push({ ...s, x, y, r: 6 + s.weight * 7 });
    });
  });

  return out;
}

export function SkillsConstellation() {
  const [hover, setHover] = useState<string | null>(null);
  const nodes = useMemo(() => layout(skills), []);
  const byId = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [nodes],
  );
  const edges = useMemo(() => {
    const out: { a: Node; b: Node; key: string }[] = [];
    for (const n of nodes) {
      for (const r of n.related ?? []) {
        if (n.id < r && byId[r]) out.push({ a: n, b: byId[r], key: `${n.id}-${r}` });
      }
    }
    return out;
  }, [nodes, byId]);

  const active: Skill | undefined = hover ? byId[hover] : undefined;

  const clusterSize = useMemo(() => {
    const counts: Partial<Record<Skill["cluster"], number>> = {};
    for (const s of skills) counts[s.cluster] = (counts[s.cluster] ?? 0) + 1;
    return counts;
  }, []);

  const clusterCenters = CLUSTER_ORDER.map((c, ci) => {
    const a = (ci / CLUSTER_ORDER.length) * Math.PI * 2 - Math.PI / 2;
    const cx = CX + Math.cos(a) * CLUSTER_RADIUS;
    const cy = CY + Math.sin(a) * CLUSTER_RADIUS;
    // Match the actual ring this cluster's nodes use (small clusters never
    // reach RING_OUTER), so the label sits just outside real content.
    const ownRing = (clusterSize[c] ?? 0) > 6 ? RING_OUTER : RING_INNER;
    return {
      cluster: c,
      cx,
      cy,
      // Label sits further out along this same spoke — pushes it away from
      // the shared center (and every other cluster) instead of always
      // straight "up", which was landing on top of a neighbor's nodes.
      labelX: clamp(CX + Math.cos(a) * (CLUSTER_RADIUS + ownRing + 34), 60, W - 60),
      labelY: clamp(CY + Math.sin(a) * (CLUSTER_RADIUS + ownRing + 34), 20, H - 10),
    };
  });

  return (
    <section id="skills" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A constellation, not a checklist"
          description="Hover any node to inspect technologies and the projects they shipped in."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <GlassPanel className="overflow-hidden lg:col-span-8">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-[560px] w-full md:h-[680px]"
              role="img"
              aria-label="Interactive skills graph"
            >
              <defs>
                <radialGradient id="halo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(0,229,255,0.5)" />
                  <stop offset="100%" stopColor="rgba(0,229,255,0)" />
                </radialGradient>
              </defs>

              {/* faint cluster guide rings */}
              {clusterCenters.map((c) => (
                <g key={c.cluster}>
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={RING_INNER}
                    fill="none"
                    stroke="rgba(255,255,255,0.04)"
                  />
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={RING_OUTER + 4}
                    fill="none"
                    stroke="rgba(255,255,255,0.025)"
                  />
                  <text
                    x={c.labelX}
                    y={c.labelY}
                    textAnchor="middle"
                    fontFamily="system-ui"
                    fontSize="16"
                    fontWeight="800"
                    letterSpacing="3"
                    fill={CLUSTER_COLORS[c.cluster]}
                    opacity="0.85"
                  >
                    {c.cluster.toUpperCase()}
                  </text>
                </g>
              ))}

              {edges.map(({ a, b, key }) => {
                const isHot = hover && (hover === a.id || hover === b.id);
                return (
                  <line
                    key={key}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={isHot ? "rgba(0,229,255,0.55)" : "rgba(255,255,255,0.05)"}
                    strokeWidth={isHot ? 1.5 : 1}
                  />
                );
              })}

              {nodes.map((n) => {
                const c = CLUSTER_COLORS[n.cluster];
                const isActive = hover === n.id;
                return (
                  <g
                    key={n.id}
                    onMouseEnter={() => setHover(n.id)}
                    onMouseLeave={() => setHover(null)}
                    style={{ cursor: "pointer" }}
                  >
                    {isActive && (
                      <circle cx={n.x} cy={n.y} r={n.r * 3.4} fill="url(#halo)" />
                    )}
                    <motion.circle
                      initial={{ opacity: 0, scale: 0.6 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      cx={n.x}
                      cy={n.y}
                      r={n.r}
                      fill={c}
                      fillOpacity={isActive ? 0.95 : 0.7}
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth={isActive ? 1.5 : 0.6}
                    />
                    {/* Always-visible compact label so every skill (incl. small nodes) reads at a glance */}
                    {!isActive && (
                      <text
                        x={n.x}
                        y={n.y + n.r + 12}
                        fill={c}
                        fillOpacity={0.9}
                        fontSize="9"
                        fontWeight="700"
                        textAnchor="middle"
                        pointerEvents="none"
                      >
                        {n.name}
                      </text>
                    )}
                    {/* Bigger highlighted label on hover */}
                    {isActive && (
                      <g>
                        <rect
                          x={n.x - n.name.length * 3.5 - 8}
                          y={n.y + n.r + 6}
                          width={n.name.length * 7 + 16}
                          height={20}
                          rx={6}
                          fill="rgba(8,12,28,0.92)"
                          stroke={c}
                          strokeOpacity={0.45}
                        />
                        <text
                          x={n.x}
                          y={n.y + n.r + 20}
                          fill="rgba(255,255,255,0.95)"
                          fontSize="11"
                          fontWeight="700"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {n.name}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="px-5 pb-4 text-center text-[11px] text-white/45">
              Hover a node — name, related tools, and projects appear in the inspector →
            </div>
          </GlassPanel>

          <div className="space-y-4 lg:col-span-4">
            <GlassPanel className="p-5">
              <p className="text-xs uppercase tracking-wider text-white/50">Inspector</p>
              {active ? (
                <>
                  <div className="mt-2 flex items-center gap-3">
                    <SkillIcon
                      id={active.id}
                      size={28}
                      tint={CLUSTER_COLORS[active.cluster]}
                    />
                    <h3 className="font-display text-xl font-bold text-white">
                      {active.name}
                    </h3>
                  </div>
                  <Badge
                    tone="cyan"
                    className="mt-2"
                    style={{
                      background: `${CLUSTER_COLORS[active.cluster]}1F`,
                      borderColor: `${CLUSTER_COLORS[active.cluster]}55`,
                      color: CLUSTER_COLORS[active.cluster],
                    }}
                  >
                    {active.cluster}
                  </Badge>
                  {active.related?.length ? (
                    <div className="mt-4">
                      <p className="text-xs uppercase tracking-wider text-white/50">Related</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {active.related.map((r) => {
                          const rel = byId[r];
                          return (
                            <span
                              key={r}
                              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs font-semibold text-white/80"
                            >
                              <SkillIcon
                                id={r}
                                size={14}
                                tint={rel ? CLUSTER_COLORS[rel.cluster] : "#00E5FF"}
                              />
                              {rel?.name ?? r}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                  {active.projectIds?.length ? (
                    <div className="mt-4">
                      <p className="text-xs uppercase tracking-wider text-white/50">Shipped in</p>
                      <ul className="mt-2 space-y-1 text-sm text-white/80">
                        {active.projectIds.map((id) => (
                          <li key={id} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                            {id.replace(/-/g, " ")}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </>
              ) : (
                <p className="mt-2 text-sm text-white/60">
                  Hover any node to see related tools and the projects it shipped in.
                </p>
              )}
            </GlassPanel>

            <GlassPanel className="p-5">
              <p className="text-xs uppercase tracking-wider text-white/50">Clusters</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                {(Object.entries(CLUSTER_COLORS) as [Skill["cluster"], string][]).map(
                  ([k, c]) => (
                    <div key={k} className="flex items-center gap-2 text-white/80">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ background: c }}
                      />
                      {k}
                    </div>
                  ),
                )}
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
