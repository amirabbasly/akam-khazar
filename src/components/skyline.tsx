"use client";

import { motion, useReducedMotion } from "motion/react";

const buildings = [
  { x: 0, w: 70, h: 120, windows: 4 },
  { x: 74, w: 52, h: 190, windows: 6 },
  { x: 130, w: 88, h: 92, windows: 3 },
  { x: 222, w: 60, h: 240, windows: 8 },
  { x: 286, w: 104, h: 142, windows: 5 },
  { x: 394, w: 64, h: 286, windows: 9 },
  { x: 462, w: 92, h: 176, windows: 6 },
  { x: 558, w: 56, h: 222, windows: 7 },
  { x: 618, w: 112, h: 122, windows: 4 },
  { x: 734, w: 66, h: 256, windows: 8 },
  { x: 804, w: 84, h: 162, windows: 5 },
  { x: 892, w: 62, h: 204, windows: 7 },
  { x: 958, w: 100, h: 112, windows: 4 },
  { x: 1062, w: 58, h: 232, windows: 7 },
  { x: 1124, w: 96, h: 152, windows: 5 },
  { x: 1224, w: 70, h: 274, windows: 8 },
  { x: 1298, w: 102, h: 134, windows: 4 },
];

export function Skyline({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1400 330"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ad8b5e" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ad8b5e" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="win-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8ab7d" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#c8ab7d" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* crane */}
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          stroke="#ad8b5e"
          strokeWidth="1"
          strokeOpacity="0.4"
        >
          <path d="M1180 330V60H1330" />
          <path d="M1180 60L1240 20L1300 60" />
          <path d="M1180 330L1140 300M1180 330L1220 300" />
          <motion.line
            x1="1300"
            y1="60"
            x2="1300"
            y2="150"
            initial={{ y2: 60 }}
            animate={reduce ? undefined : { y2: [60, 150, 60] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.rect
            x="1294"
            y="150"
            width="12"
            height="8"
            fill="#ad8b5e"
            fillOpacity="0.5"
            stroke="none"
            initial={{ y: 150 }}
            animate={reduce ? undefined : { y: [150, 230, 150] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>

        {/* skyline */}
        {buildings.map((b, i) => {
          const base = 330;
          const top = base - b.h;
          const cols = Math.max(1, Math.floor(b.w / 18));
          const rows = b.windows;
          return (
            <g key={i}>
              <motion.rect
                x={b.x}
                y={top}
                width={b.w}
                height={b.h}
                fill="url(#sky-fade)"
                stroke="#ad8b5e"
                strokeWidth="1"
                strokeOpacity="0.45"
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                style={{ originY: 1, originX: 0.5 }}
                transition={{
                  duration: reduce ? 0 : 1.1,
                  delay: reduce ? 0 : 0.05 * i,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
              {Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((__, c) => {
                  const lit = (r * 7 + c * 13 + i * 3) % 5 < 2;
                  if (!lit) return null;
                  return (
                    <motion.rect
                      key={`${r}-${c}`}
                      x={b.x + 8 + c * 18}
                      y={top + 12 + r * ((b.h - 24) / rows)}
                      width="6"
                      height="8"
                      rx="1"
                      fill="url(#win-glow)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: [0, 1, 0.4, 1] }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 2.5,
                        delay: 0.6 + i * 0.06 + r * 0.08,
                        repeat: reduce ? 0 : Infinity,
                        repeatDelay: 4 + ((r + c) % 5),
                      }}
                    />
                  );
                }),
              )}
              {i === 5 && (
                <motion.line
                  x1={b.x + b.w / 2}
                  y1={top}
                  x2={b.x + b.w / 2}
                  y2={top - 28}
                  stroke="#c8ab7d"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              )}
            </g>
          );
        })}

        <line x1="0" y1="330" x2="1400" y2="330" stroke="#ad8b5e" strokeOpacity="0.5" strokeWidth="1" />
      </svg>
    </div>
  );
}
