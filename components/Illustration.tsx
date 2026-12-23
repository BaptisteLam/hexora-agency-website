import type { CSSProperties } from "react";
import type { ServiceIconName } from "@/lib/services";
import { InView } from "./InView";

export type IllustrationName = ServiceIconName;

const themes = {
  light: { "--i-ink": "#0A0A0B", "--i-surface": "#FFFFFF", "--i-soft": "#F7F7F5", "--i-line": "#E4E4E0", "--i-accent": "#3A3AFF" },
  dark: { "--i-ink": "#F7F7F5", "--i-surface": "#16161A", "--i-soft": "#0A0A0B", "--i-line": "#2A2A2E", "--i-accent": "#8A8AFF" },
} as const;

const ink = "var(--i-ink)";
const surface = "var(--i-surface)";
const soft = "var(--i-soft)";
const line = "var(--i-line)";
const accent = "var(--i-accent)";

/** Fenêtre d'application : cadre + barre de titre */
function Window({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={surface} stroke={line} />
      <line x1={x} y1={y + 22} x2={x + w} y2={y + 22} stroke={line} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 14 + i * 10} cy={y + 11} r="3" fill={line} />
      ))}
    </g>
  );
}

function AppIllustration() {
  const bars = [46, 70, 38, 92, 64, 110, 84];
  return (
    <>
      <Window x={30} y={24} w={340} h={232} />
      <rect x={30} y={46} width={70} height={210} fill={soft} />
      {[64, 84, 104, 124].map((y, i) => (
        <rect key={y} x={44} y={y} width={i === 0 ? 30 : 40} height={6} rx="3" fill={i === 0 ? ink : line} />
      ))}
      <line x1={100} y1={46} x2={100} y2={256} stroke={line} />
      {bars.map((h, i) => (
        <rect
          key={i}
          className="ill-grow"
          style={{ animationDelay: `${i * 90}ms` }}
          x={124 + i * 32}
          y={200 - h}
          width={18}
          height={h}
          rx="3"
          fill={i === 5 ? accent : ink}
          opacity={i === 5 ? 1 : 0.9}
        />
      ))}
      <line x1={116} y1={200} x2={354} y2={200} stroke={line} />
      {[216, 232].map((y) => (
        <g key={y}>
          <rect x={124} y={y} width={90} height={6} rx="3" fill={line} />
          <rect x={300} y={y} width={46} height={6} rx="3" fill={line} />
        </g>
      ))}
      <g className="ill-toast">
        <rect x={232} y={58} width={126} height={34} rx="8" fill={ink} />
        <circle cx={250} cy={75} r="6" fill={accent} />
        <rect x={262} y={72} width={80} height={6} rx="3" fill={soft} opacity="0.7" />
      </g>
    </>
  );
}

function SaasIllustration() {
  return (
    <>
      <g opacity="0.5">
        <rect x={86} y={20} width={260} height={170} rx="8" fill={surface} stroke={line} />
      </g>
      <g opacity="0.75">
        <rect x={66} y={44} width={260} height={170} rx="8" fill={surface} stroke={line} />
      </g>
      <g className="ill-float">
        <Window x={46} y={68} w={260} h={180} />
        <rect x={66} y={110} width={96} height={10} rx="5" fill={ink} />
        <rect x={66} y={130} width={140} height={6} rx="3" fill={line} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={66 + i * 78} y={156} width={66} height={72} rx="6" fill={i === 1 ? accent : soft} stroke={i === 1 ? accent : line} />
            <rect x={76 + i * 78} y={170} width={30} height={6} rx="3" fill={i === 1 ? surface : ink} />
            <rect x={76 + i * 78} y={186} width={40} height={12} rx="3" fill={i === 1 ? surface : line} />
          </g>
        ))}
      </g>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          className="ill-pulse"
          style={{ animationDelay: `${i * 400}ms` }}
          cx={330 + (i % 2) * 22}
          cy={120 + i * 40}
          r={9}
          fill={i === 0 ? accent : ink}
        />
      ))}
    </>
  );
}

function UsersIllustration() {
  const nodes = [
    [200, 40],
    [320, 100],
    [320, 200],
    [200, 250],
    [80, 200],
    [80, 100],
  ];
  return (
    <>
      {nodes.map(([x, y], i) => (
        <line key={i} className="ill-flow" x1={200} y1={145} x2={x} y2={y} stroke={line} strokeWidth="1.5" style={{ animationDelay: `${i * 200}ms` }} />
      ))}
      <polygon points="200,105 234.6,125 234.6,165 200,185 165.4,165 165.4,125" fill={surface} stroke={ink} strokeWidth="1.5" />
      <polygon points="200,105 234.6,125 200,145 165.4,125" fill={accent} />
      <polyline points="165.4,125 200,145 234.6,125" fill="none" stroke={ink} strokeWidth="1.5" />
      <line x1={200} y1={145} x2={200} y2={185} stroke={ink} strokeWidth="1.5" />
      {nodes.map(([x, y], i) => (
        <g key={i} className={i % 2 ? "ill-float" : undefined} style={{ animationDelay: `${i * 300}ms` }}>
          <circle cx={x} cy={y} r={20} fill={surface} stroke={line} />
          <circle cx={x} cy={y - 5} r={6} fill={i === 1 ? accent : ink} />
          <path d={`M${x - 10} ${y + 12} a10 8 0 0 1 20 0`} fill={i === 1 ? accent : ink} />
        </g>
      ))}
    </>
  );
}

function PipelineIllustration() {
  const cols = [40, 130, 220, 310];
  return (
    <>
      {cols.map((x, c) => (
        <g key={x}>
          <rect x={x} y={30} width={74} height={220} rx="8" fill={soft} stroke={line} />
          <rect x={x + 10} y={42} width={c === 3 ? 30 : 40} height={6} rx="3" fill={ink} />
          {Array.from({ length: 3 - (c % 2) }).map((_, r) => (
            <g key={r}>
              <rect x={x + 8} y={60 + r * 46} width={58} height={38} rx="5" fill={surface} stroke={line} />
              <rect x={x + 16} y={70 + r * 46} width={30} height={5} rx="2.5" fill={ink} opacity="0.85" />
              <rect x={x + 16} y={82 + r * 46} width={40} height={5} rx="2.5" fill={line} />
            </g>
          ))}
        </g>
      ))}
      <g className="ill-slide" style={{ "--slide": "90px" } as CSSProperties}>
        <rect x={48} y={200} width={58} height={38} rx="5" fill={accent} />
        <rect x={56} y={210} width={30} height={5} rx="2.5" fill={surface} />
        <rect x={56} y={222} width={40} height={5} rx="2.5" fill={surface} opacity="0.6" />
      </g>
    </>
  );
}

function GridIllustration() {
  const tiles = [
    [40, 40],
    [150, 40],
    [260, 40],
    [40, 150],
    [150, 150],
    [260, 150],
  ];
  return (
    <>
      <line className="ill-flow" x1={90} y1={90} x2={310} y2={200} stroke={accent} strokeWidth="1.5" />
      <line className="ill-flow" x1={310} y1={90} x2={90} y2={200} stroke={line} strokeWidth="1.5" style={{ animationDelay: "400ms" }} />
      {tiles.map(([x, y], i) => (
        <g key={i} className={i === 4 ? "ill-float" : undefined}>
          <rect x={x} y={y} width={100} height={90} rx="8" fill={i === 4 ? ink : surface} stroke={i === 4 ? ink : line} />
          <rect x={x + 14} y={y + 16} width={20} height={20} rx="4" fill={i === 4 ? accent : soft} stroke={i === 4 ? accent : line} />
          <rect x={x + 14} y={y + 50} width={56} height={6} rx="3" fill={i === 4 ? surface : ink} opacity={i === 4 ? 0.9 : 0.85} />
          <rect x={x + 14} y={y + 64} width={40} height={6} rx="3" fill={i === 4 ? surface : line} opacity={i === 4 ? 0.4 : 1} />
        </g>
      ))}
    </>
  );
}

function CodeIllustration() {
  return (
    <>
      <Window x={24} y={60} w={130} h={160} />
      <Window x={246} y={60} w={130} h={160} />
      {[100, 118, 136, 154, 172].map((y, i) => (
        <g key={y}>
          <rect x={40} y={y} width={[60, 80, 50, 70, 40][i]} height={6} rx="3" fill={i === 1 ? accent : line} />
          <rect x={262} y={y} width={[70, 50, 80, 40, 60][i]} height={6} rx="3" fill={i === 3 ? accent : line} />
        </g>
      ))}
      {[110, 140, 170].map((y, i) => (
        <path
          key={y}
          className="ill-flow"
          style={{ animationDelay: `${i * 300}ms` }}
          d={`M154 ${y} C200 ${y - 30}, 200 ${y + 30}, 246 ${y}`}
          fill="none"
          stroke={i === 1 ? accent : ink}
          strokeWidth="1.5"
        />
      ))}
      <g className="ill-pulse">
        <circle cx={200} cy={140} r={16} fill={ink} />
        <path d="M194 134l-6 6 6 6M206 134l6 6-6 6" stroke={soft} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
      <rect x={176} y={236} width={48} height={6} rx="3" fill={ink} className="ill-blink" />
    </>
  );
}

const drawings: Record<IllustrationName, () => React.ReactElement> = {
  app: AppIllustration,
  layers: SaasIllustration,
  users: UsersIllustration,
  pipeline: PipelineIllustration,
  grid: GridIllustration,
  code: CodeIllustration,
};

/** Illustration animée aux couleurs de la DA. Décorative : masquée des lecteurs d'écran. */
export function Illustration({
  name,
  tone = "light",
  className = "",
}: {
  name: IllustrationName;
  tone?: "light" | "dark";
  className?: string;
}) {
  const Drawing = drawings[name];
  return (
    <InView className={`w-full ${className}`}>
    <svg
      viewBox="0 0 400 280"
      className="ill block h-auto w-full"
      style={themes[tone] as CSSProperties}
      aria-hidden="true"
      focusable="false"
    >
      <Drawing />
    </svg>
    </InView>
  );
}
