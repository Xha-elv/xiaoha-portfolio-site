import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const columns = Array.from({ length: 12 }, (_, index) => index);
const rows = Array.from({ length: 7 }, (_, index) => index);

function Leaf({ x, y, scale, rotate, color, opacity }: {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  color: string;
  opacity: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <path
        fill={color}
        d="M0 0C39 3 69 33 72 72C33 69 3 39 0 0Z"
      />
      <path
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        d="M15 14C28 31 43 47 65 66"
        opacity="0.55"
      />
      <path
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        d="M30 37L17 38M42 50L39 31M52 60L62 45"
        opacity="0.45"
      />
    </g>
  );
}

function LeafLayer({
  color,
  opacity,
  offsetX,
  offsetY,
  scale,
}: {
  color: string;
  opacity: number;
  offsetX: number;
  offsetY: number;
  scale: number;
}) {
  return (
    <svg width="2304" height="1512" viewBox="0 0 2304 1512" style={{ position: "absolute", inset: 0 }}>
      {rows.flatMap((row) =>
        columns.map((column) => {
          const x = column * 192 + ((row % 2) * 80) + offsetX;
          const y = row * 216 + offsetY;
          const rotate = ((column * 27 + row * 39) % 70) - 35;
          const size = scale * (0.75 + ((column + row) % 4) * 0.12);
          return (
            <Leaf
              key={`${row}-${column}`}
              x={x}
              y={y}
              rotate={rotate}
              scale={size}
              color={color}
              opacity={opacity}
            />
          );
        }),
      )}
    </svg>
  );
}

export function EntryLeafBackground() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: "#7dc395", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${progress * 192}px, ${progress * 216}px)`,
        }}
      >
        <LeafLayer color="#50ae7f" opacity={0.22} offsetX={-192} offsetY={-216} scale={0.9} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `translate(${-progress * 192}px, ${progress * 216}px)`,
        }}
      >
        <LeafLayer color="#5cbc8b" opacity={0.16} offsetX={-96} offsetY={-216} scale={0.65} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(184,224,190,0.22), transparent 28%), radial-gradient(circle at 78% 72%, rgba(93,174,128,0.18), transparent 32%)",
        }}
      />
    </AbsoluteFill>
  );
}
