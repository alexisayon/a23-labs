import type { PortfolioId } from "@/features/marketing/localizations";

function Plate({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 480 300"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      {children}
    </svg>
  );
}

function WorkspaceDrawing() {
  return (
    <Plate>
      <rect x="28" y="28" width="96" height="244" stroke="currentColor" strokeOpacity="0.55" />
      <line x1="44" y1="58" x2="108" y2="58" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="44" y1="80" x2="96" y2="80" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="44" y1="102" x2="102" y2="102" stroke="#F26A38" />
      <rect x="140" y="28" width="312" height="244" stroke="currentColor" strokeOpacity="0.75" />
      <line x1="140" y1="68" x2="452" y2="68" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="160" y="92" width="128" height="72" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="304" y="92" width="128" height="72" stroke="#F26A38" />
      <line x1="160" y1="196" x2="432" y2="196" stroke="currentColor" strokeOpacity="0.3" />
      <line x1="160" y1="220" x2="380" y2="220" stroke="currentColor" strokeOpacity="0.3" />
      <line x1="160" y1="244" x2="340" y2="244" stroke="currentColor" strokeOpacity="0.3" />
    </Plate>
  );
}

function SchedulingDrawing() {
  return (
    <Plate>
      <rect x="32" y="48" width="250" height="204" stroke="currentColor" strokeOpacity="0.7" />
      {Array.from({ length: 5 }, (_, column) =>
        Array.from({ length: 4 }, (_, row) => {
          const hot = column === 3 && row === 1;
          return (
            <rect
              key={`${column}-${row}`}
              x={48 + column * 44}
              y={68 + row * 42}
              width="32"
              height="30"
              fill={hot ? "#F26A38" : "none"}
              stroke={hot ? "#F26A38" : "currentColor"}
              strokeOpacity={hot ? 1 : 0.35}
            />
          );
        }),
      )}
      <line x1="292" y1="131" x2="360" y2="131" stroke="#F26A38" />
      <circle cx="392" cy="131" r="28" stroke="#F26A38" />
      <path d="M380 131h24M392 119v24" stroke="#F26A38" />
    </Plate>
  );
}

function CommercialDrawing() {
  return (
    <Plate>
      <path
        d="M78 36 H250 V264 H78 Z"
        stroke="currentColor"
        strokeOpacity="0.75"
      />
      <line x1="98" y1="72" x2="220" y2="72" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="98" y1="98" x2="200" y2="98" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="98" y1="124" x2="214" y2="124" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="98" y1="196" x2="230" y2="196" stroke="#F26A38" />
      <line x1="98" y1="220" x2="176" y2="220" stroke="#F26A38" />
      <rect x="292" y="96" width="140" height="108" stroke="currentColor" strokeOpacity="0.7" />
      <rect x="312" y="154" width="100" height="28" stroke="#F26A38" />
    </Plate>
  );
}

function CatalogDrawing() {
  return (
    <Plate>
      {Array.from({ length: 4 }, (_, column) => (
        <rect
          key={column}
          x={36 + column * 52}
          y={72}
          width="36"
          height={column === 1 ? 156 : 120}
          stroke={column === 1 ? "#F26A38" : "currentColor"}
          strokeOpacity={column === 1 ? 1 : 0.55}
        />
      ))}
      <line x1="260" y1="84" x2="444" y2="84" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="260" y1="116" x2="400" y2="116" stroke="currentColor" strokeOpacity="0.4" />
      <line x1="260" y1="148" x2="420" y2="148" stroke="#F26A38" />
      <rect x="260" y="184" width="168" height="44" stroke="currentColor" strokeOpacity="0.7" />
    </Plate>
  );
}

const drawings = {
  refut: SchedulingDrawing,
  barbex: WorkspaceDrawing,
  duocash: CommercialDrawing,
  bruma: CatalogDrawing,
} as const;

export function CapabilityDrawing({ id }: { id: PortfolioId }) {
  const Drawing = drawings[id];
  return <Drawing />;
}
