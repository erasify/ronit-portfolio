const nodes = [
  { id: "ingest", label: "raw_data.csv", sub: "ingest", x: 40, y: 40 },
  { id: "clean", label: "pandas.clean()", sub: "transform", x: 40, y: 150 },
  { id: "model", label: "model.fit()", sub: "train", x: 220, y: 95 },
  { id: "ship", label: "app.deploy()", sub: "ship", x: 400, y: 40 },
];

export default function PipelineDiagram() {
  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0" aria-hidden="true">
      <svg
        viewBox="0 0 460 220"
        className="w-full h-auto overflow-visible"
        fill="none"
      >
        {/* connecting path: ingest -> clean -> model -> ship */}
        <path
          d="M 76 58 L 76 150 L 220 113"
          stroke="var(--pipeline-line)"
          strokeWidth="2"
        />
        <path
          d="M 76 150 L 220 113 L 400 58"
          stroke="#2F9E96"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="pipeline-flow"
        />

        {/* nodes */}
        {nodes.map((n, i) => (
          <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
            <rect
              x="-4"
              y="-22"
              width={n.label.length * 7.4 + 26}
              height="44"
              rx="6"
              fill={i === nodes.length - 1 ? "var(--pipeline-ship-bg)" : "var(--pipeline-node-bg)"}
              stroke={i === nodes.length - 1 ? "var(--pipeline-ship-bg)" : "var(--pipeline-node-border)"}
              strokeWidth="1.5"
            />
            <circle
              cx="10"
              cy="0"
              r="4"
              fill={i === nodes.length - 1 ? "#E8963C" : "#2F9E96"}
              className={i < nodes.length - 1 ? "pulse-dot" : ""}
              style={{ animationDelay: `${i * 0.4}s` }}
            />
            <text
              x="22"
              y="-4"
              className="fill-ink-soft dark:fill-paper/50 font-mono"
              style={{ fontSize: "9px", letterSpacing: "0.02em" }}
            >
              {n.sub}
            </text>
            <text
              x="22"
              y="10"
              className={i === nodes.length - 1 ? "fill-paper" : "fill-ink dark:fill-paper"}
              style={{ fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>

      <style>{`
        .pipeline-flow {
          stroke-dashoffset: 0;
          animation: dash-flow 3.5s linear infinite;
        }
        @keyframes dash-flow {
          to { stroke-dashoffset: -48; }
        }
        .pulse-dot {
          animation: pulse-dot 2s ease-in-out infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pipeline-flow, .pulse-dot { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
