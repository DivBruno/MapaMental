import { useState } from "react";

const CANVAS_W = 2400;
const CANVAS_H = 1760;

const CX = 1150;
const CY = 870;

const BRANCH_W = 155;
const BRANCH_H = 58;

const CHILD_W = 190;
const CHILD_H = 68;

const CENTER_W = 230;
const CENTER_H = 95;

function bez(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
}

function SvgBox({
  x,
  y,
  w,
  h,
  lines,
  color,
  bg,
  border,
  sub,
  selected,
  onClick,
  isBranch,
  isCenter
}) {
  const lh = isCenter ? 18 : 14.5;
  const startY = y - ((lines.length - 1) * lh) / 2;

  return (
    <g onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={isCenter ? 18 : 11}
        fill={bg}
        stroke={selected ? "#ffffff" : border}
        strokeWidth={selected ? 3 : isCenter ? 2.5 : isBranch ? 2 : 1.5}
      />

      {lines.map((line, i) => (
        <text
          key={i}
          x={x}
          y={startY + i * lh}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={color}
          fontSize={isCenter ? 14 : isBranch ? 12.5 : 11.5}
          fontWeight={isCenter ? "800" : isBranch ? "700" : "600"}
          fontFamily="'Trebuchet MS', Tahoma, sans-serif"
        >
          {line}
        </text>
      ))}

      {sub && (
        <text
          x={x}
          y={y + h / 2 - 10}
          textAnchor="middle"
          fill={color}
          opacity={0.55}
          fontSize={9.5}
        >
          {sub.toUpperCase()}
        </text>
      )}
    </g>
  );
}

const branches = [
  {
    id: "tipos",
    label: ["Tipos de", "Hipersensibilidade"],
    x: 450,
    y: 390,
    color: "#c4b5fd",
    bg: "#1e1347",
    border: "#a78bfa",
    children: [
      { label: ["Tipo I – Anafilática"], x: 130, y: 160 },
      { label: ["Tipo II – Citotóxica"], x: 130, y: 310 },
      { label: ["Tipo III – Complexos", "Imunes"], x: 130, y: 460 },
      { label: ["Tipo IV – Retardada"], x: 130, y: 620 }
    ]
  },
  {
    id: "anestesicos",
    label: ["Anestésicos", "Locais"],
    x: 930,
    y: 195,
    color: "#bae6fd",
    bg: "#0c2a3f",
    border: "#38bdf8",
    children: [
      { label: ["Ésteres"], x: 680, y: 40 },
      { label: ["Amidas"], x: 900, y: 35 },
      { label: ["Constituintes", "Alergênicos"], x: 1130, y: 45 },
      { label: ["Reações Clínicas"], x: 1290, y: 170 }
    ]
  }
];

export default function MindMap() {
  const [selected, setSelected] = useState(null);

  const handleChild = (branchId, ci) => {
    const id = `${branchId}-${ci}`;
    setSelected(selected === id ? null : id);
  };

  return (
    <div
      style={{
        background: "#0b0b1a",
        minHeight: "100vh",
        fontFamily: "'Trebuchet MS', sans-serif"
      }}
    >
      <svg width={CANVAS_W} height={CANVAS_H}>
        <rect width={CANVAS_W} height={CANVAS_H} fill="#0b0b1a" />

        {branches.map((b) => (
          <path
            key={b.id}
            d={bez(CX, CY, b.x, b.y)}
            fill="none"
            stroke={b.border}
            strokeWidth={2.5}
            opacity={0.45}
          />
        ))}

        <SvgBox
          x={CX}
          y={CY}
          w={CENTER_W}
          h={CENTER_H}
          lines={["Reações Alérgicas", "Medicamentosas"]}
          sub="Consultório Odontológico"
          color="#ffffff"
          bg="#1a0a2e"
          border="#e94560"
          isCenter
        />

        {branches.map((b) => (
          <SvgBox
            key={b.id}
            x={b.x}
            y={b.y}
            w={BRANCH_W}
            h={BRANCH_H}
            lines={b.label}
            color={b.color}
            bg={b.bg}
            border={b.border}
            isBranch
          />
        ))}

        {branches.map((b) =>
          b.children.map((child, ci) => (
            <SvgBox
              key={`${b.id}-${ci}`}
              x={child.x}
              y={child.y}
              w={CHILD_W}
              h={CHILD_H}
              lines={child.label}
              color={b.color}
              bg={b.bg}
              border={b.border}
              selected={selected === `${b.id}-${ci}`}
              onClick={() => handleChild(b.id, ci)}
            />
          ))
        )}
      </svg>
    </div>
  );
}