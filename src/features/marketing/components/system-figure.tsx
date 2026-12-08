"use client";

import { useEffect, useState, type PointerEvent } from "react";

const SECTION_ORDER = ["work", "services", "approach", "process"] as const;

const ideas = [
  { kind: "circle" as const, x: 92, y: 135 },
  { kind: "square" as const, x: 124, y: 245 },
  { kind: "dot" as const, x: 86, y: 355 },
  { kind: "tilt" as const, x: 118, y: 465 },
];

function IdeaGlyph({
  kind,
  x,
  y,
}: {
  kind: (typeof ideas)[number]["kind"];
  x: number;
  y: number;
}) {
  if (kind === "circle") {
    return (
      <circle cx={x} cy={y} r="22" stroke="#F3F0E8" strokeOpacity="0.85" />
    );
  }
  if (kind === "square") {
    return (
      <rect
        x={x - 18}
        y={y - 18}
        width="36"
        height="36"
        stroke="#F3F0E8"
        strokeOpacity="0.85"
      />
    );
  }
  if (kind === "dot") {
    return <circle cx={x} cy={y} r="6.5" fill="#F26A38" />;
  }
  return (
    <rect
      x={x - 16}
      y={y - 16}
      width="32"
      height="32"
      stroke="#F3F0E8"
      strokeOpacity="0.85"
      transform={`rotate(18 ${x} ${y})`}
    />
  );
}

export function SystemFigure() {
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(2);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const elements = SECTION_ORDER.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => Boolean(node),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        const index = SECTION_ORDER.findIndex((item) => item === id);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.35] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduced]);

  function onPointerMove(event: PointerEvent<SVGSVGElement>) {
    if (reduced) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;
    const px = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const py = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    event.currentTarget.style.setProperty("--px", px.toFixed(3));
    event.currentTarget.style.setProperty("--py", py.toFixed(3));
  }

  function onPointerLeave(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  }

  const modules = [
    { id: "01", y: 96 },
    { id: "02", y: 206 },
    { id: "03", y: 316 },
    { id: "04", y: 426 },
  ];

  return (
    <svg
      viewBox="0 0 560 680"
      className="system-figure"
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <path
        d="M16 36 V16 H36 M524 16 H544 V36 M16 644 V664 H36 M524 664 H544 V644"
        stroke="#F3F0E8"
        strokeOpacity="0.4"
      />
      <rect
        x="28"
        y="36"
        width="504"
        height="580"
        stroke="#F3F0E8"
        strokeOpacity="0.28"
      />
      <g className="system-core">
        <line
          x1="268"
          y1="110"
          x2="268"
          y2="500"
          stroke="#F3F0E8"
          strokeOpacity="0.45"
        />
        {ideas.map((idea, index) => {
          const hot = index === active;
          const lineStart =
            idea.kind === "circle"
              ? idea.x + 24
              : idea.kind === "square"
                ? idea.x + 20
                : idea.kind === "dot"
                  ? idea.x + 10
                  : idea.x + 22;
          return (
            <g key={idea.kind}>
              <line
                x1={lineStart}
                y1={idea.y}
                x2="320"
                y2={idea.y}
                stroke={hot ? "#F26A38" : "#F3F0E8"}
                strokeOpacity={hot ? 1 : 0.45}
                strokeWidth={hot ? 1.75 : 1}
              />
              <circle
                cx="268"
                cy={idea.y}
                r={hot ? 3.5 : 2.4}
                fill={hot ? "#F26A38" : "#151515"}
                stroke={hot ? "#F26A38" : "#F3F0E8"}
              />
              <IdeaGlyph kind={idea.kind} x={idea.x} y={idea.y} />
            </g>
          );
        })}
        {modules.map((module, index) => {
          const hot = index === active;
          return (
            <g key={module.id}>
              <rect
                x="320"
                y={module.y}
                width="188"
                height="78"
                stroke={hot ? "#F26A38" : "#F3F0E8"}
                strokeOpacity={hot ? 1 : 0.72}
              />
              <text
                x="336"
                y={module.y + 24}
                fill={hot ? "#F26A38" : "#C4C4BC"}
                fontFamily="var(--font-plex), ui-monospace, monospace"
                fontSize="12"
              >
                {module.id}
              </text>
              <line
                x1="336"
                y1={module.y + 40}
                x2="484"
                y2={module.y + 40}
                stroke="#F3F0E8"
                strokeOpacity="0.35"
              />
              <line
                x1="336"
                y1={module.y + 54}
                x2={hot ? 460 : 430}
                y2={module.y + 54}
                stroke={hot ? "#F26A38" : "#F3F0E8"}
                strokeOpacity={hot ? 0.9 : 0.28}
              />
            </g>
          );
        })}
      </g>
      <text
        x="28"
        y="644"
        fill="#C4C4BC"
        fontFamily="var(--font-plex), ui-monospace, monospace"
        fontSize="12"
        letterSpacing="1.4"
      >
        FIG. 01 / SIGNAL ASSEMBLY
      </text>
    </svg>
  );
}
