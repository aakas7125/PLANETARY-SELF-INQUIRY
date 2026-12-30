import type { ReactNode } from "react";

const ink = "#2d4a3c";
const clay = "#8c4a32";
const paper = "#f7f3ea";
const wash = "#dfe8e2";

function Scene({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 160 88"
      fill="none"
      aria-hidden="true"
      className="h-16 w-full"
      data-lifecycle-illustration={title}
    >
      <rect x="1" y="1" width="158" height="86" rx="12" fill={wash} />
      {children}
    </svg>
  );
}

function Phone({ x, y, dashed = false }: { x: number; y: number; dashed?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="0"
        y="0"
        width="22"
        height="38"
        rx="3.5"
        fill={paper}
        stroke={ink}
        strokeWidth="1.6"
        strokeDasharray={dashed ? "3 2" : undefined}
      />
      <path d="M8 33h6" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export function StageIllustration({ id }: { id: string }) {
  if (id === "raw-materials") {
    return (
      <Scene title="raw-materials">
        <path d="M18 62 38 28l18 34Z" fill="#c9d7cf" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M48 64 74 22l22 42Z" fill="#b7c9bf" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M86 64 112 34l22 30Z" fill="#c9d7cf" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M22 68h116" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="128" cy="28" r="7" fill={paper} stroke={ink} strokeWidth="1.6" />
        <path d="M124 28h8M128 24v8" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
      </Scene>
    );
  }

  if (id === "refining-processing") {
    return (
      <Scene title="refining-processing">
        <rect x="22" y="28" width="28" height="36" rx="4" fill={paper} stroke={ink} strokeWidth="1.6" />
        <rect x="66" y="22" width="28" height="42" rx="4" fill={paper} stroke={ink} strokeWidth="1.6" />
        <rect x="110" y="32" width="28" height="32" rx="4" fill={paper} stroke={ink} strokeWidth="1.6" />
        <path d="M50 46h16M94 46h16" stroke={ink} strokeWidth="1.6" />
        <path d="M30 28v-8h12v8M74 22v-8h12v8" stroke={ink} strokeWidth="1.6" />
        <path d="M36 40h8M80 36h8M118 46h12" stroke={clay} strokeWidth="1.6" strokeLinecap="round" />
      </Scene>
    );
  }

  if (id === "components") {
    return (
      <Scene title="components">
        <rect x="18" y="24" width="52" height="40" rx="4" fill={paper} stroke={ink} strokeWidth="1.6" />
        <rect x="28" y="34" width="14" height="14" rx="1.5" stroke={ink} strokeWidth="1.5" />
        <path d="M48 36h14M48 44h14M48 52h10" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
        <rect x="82" y="22" width="22" height="44" rx="3" fill={paper} stroke={ink} strokeWidth="1.6" />
        <rect x="86" y="28" width="14" height="28" rx="1.5" fill={wash} stroke={ink} strokeWidth="1.3" />
        <rect x="116" y="30" width="26" height="28" rx="3" fill={paper} stroke={ink} strokeWidth="1.6" />
        <path d="M122 38h14M122 46h14" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
      </Scene>
    );
  }

  if (id === "assembly") {
    return (
      <Scene title="assembly">
        <Phone x={69} y={24} />
        <rect x="22" y="30" width="28" height="18" rx="2" fill={paper} stroke={ink} strokeWidth="1.5" />
        <rect x="110" y="28" width="26" height="16" rx="2" fill={paper} stroke={ink} strokeWidth="1.5" />
        <rect x="112" y="50" width="22" height="14" rx="2" fill={paper} stroke={ink} strokeWidth="1.5" />
        <path d="M50 40h16M94 38h16M94 56h16" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      </Scene>
    );
  }

  if (id === "distribution-transport") {
    return (
      <Scene title="distribution-transport">
        <rect x="18" y="30" width="46" height="32" rx="3" fill={paper} stroke={ink} strokeWidth="1.6" />
        <path d="M18 42h46" stroke={ink} strokeWidth="1.5" />
        <path d="M34 30v12" stroke={ink} strokeWidth="1.5" />
        <path d="M78 50h18" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M90 44l8 6-8 6" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="104" y="34" width="28" height="20" rx="2" fill={paper} stroke={ink} strokeWidth="1.6" />
        <path d="M132 40h10l6 8v6h-16" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="114" cy="58" r="4" fill={paper} stroke={ink} strokeWidth="1.5" />
        <circle cx="138" cy="58" r="4" fill={paper} stroke={ink} strokeWidth="1.5" />
      </Scene>
    );
  }

  if (id === "use-repair") {
    return (
      <Scene title="use-repair">
        <Phone x={34} y={24} />
        <path d="M56 58c10 8 18 8 26 0" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <rect x="82" y="50" width="16" height="10" rx="2" fill={paper} stroke={ink} strokeWidth="1.5" />
        <path d="M108 28l16 16M116 24l16 16" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M112 48h24" stroke={clay} strokeWidth="1.6" strokeLinecap="round" />
      </Scene>
    );
  }

  if (id === "resale-refurbishment-second-life") {
    return (
      <Scene title="resale-refurbishment-second-life">
        <Phone x={28} y={24} />
        <Phone x={110} y={24} />
        <path d="M58 36h18" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M70 30l8 6-8 6" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M102 52H84" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M90 46l-8 6 8 6" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="80" cy="68" r="6" fill={paper} stroke={ink} strokeWidth="1.4" />
      </Scene>
    );
  }

  if (id === "end-of-life") {
    return (
      <Scene title="end-of-life">
        <Phone x={28} y={22} dashed />
        <path d="M58 44h22" stroke={ink} strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
        <rect x="88" y="30" width="48" height="32" rx="3" fill={paper} stroke={ink} strokeWidth="1.6" />
        <path d="M88 40h48" stroke={ink} strokeWidth="1.5" />
        <path d="M100 50h24" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M24 70h112" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      </Scene>
    );
  }

  return (
    <Scene title="unknown-stage">
      <circle cx="80" cy="44" r="14" stroke={ink} strokeWidth="1.6" />
    </Scene>
  );
}

function documentedShareFromFact(fact: string) {
  const match = fact.match(/About ([0-9]+(?:\.[0-9]+)?)%/);
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isFinite(value) ? value : null;
}

export function DocumentedShareVisual({
  fact,
  labelledBy,
}: {
  fact: string;
  labelledBy: string;
}) {
  const share = documentedShareFromFact(fact);
  if (share == null) return null;

  return (
    <div className="mt-3 min-w-0" aria-labelledby={labelledBy}>
      <svg viewBox="0 0 200 16" className="h-3.5 w-full" aria-hidden="true">
        <rect x="0" y="2" width="200" height="12" rx="3" fill="#e0d9c8" stroke="#2d4a3c" strokeWidth="1" />
        <rect x="1" y="3" width={Math.max(4, share * 1.98)} height="10" rx="2" fill={ink} />
      </svg>
    </div>
  );
}
