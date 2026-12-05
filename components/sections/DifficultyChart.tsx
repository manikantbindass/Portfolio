"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import type { LCStats } from "@/components/StatsProvider";
import styles from "./DifficultyChart.module.css";

const difficulties = [
  { key: "easy", label: "Easy", color: "var(--teal)" },
  { key: "medium", label: "Medium", color: "var(--gold)" },
  { key: "hard", label: "Hard", color: "var(--rose)" },
] as const;

type Difficulty = (typeof difficulties)[number]["key"];

export default function DifficultyChart({ stats }: { stats: LCStats }) {
  const [selected, setSelected] = useState<Difficulty | null>(null);
  const chartRef = useRef<HTMLElement>(null);
  const isInView = useInView(chartRef, { once: true, amount: 0.35 });
  const { total } = stats;
  const hasSolved = total > 0;
  const toShare = (value: number) => hasSolved ? (value / total) * 100 : 0;
  const offsets = { easy: 0, medium: toShare(stats.easy), hard: toShare(stats.easy + stats.medium) };
  const current = difficulties.find(({ key }) => key === selected);
  const count = current ? stats[current.key] : total;
  const share = Math.round(toShare(count));
  const markerAngle = current ? (offsets[current.key] + toShare(count) / 2) * 3.6 : 0;

  return (
    <article ref={chartRef} className={styles.chart} aria-labelledby="difficulty-chart-title">
      <div className={styles.donut}>
        <svg className={styles.gauge} data-visible={isInView} viewBox="0 0 240 240" aria-hidden="true">
          <circle className={styles.track} cx="120" cy="120" r="95" />
          <g transform="rotate(-90 120 120)">
            {difficulties.filter(({ key }) => stats[key] > 0).map(({ key, color }) => {
              const length = toShare(stats[key]);
              const gap = Math.min(1, length * 0.22);

              return (
                <circle
                  key={key}
                  className={styles.segment}
                  data-muted={selected !== null && selected !== key}
                  data-highlighted={selected === key}
                  cx="120"
                  cy="120"
                  r="95"
                  pathLength="100"
                  stroke={color}
                  strokeDasharray={`${length - gap} ${100 - length + gap}`}
                  strokeDashoffset={-(offsets[key] + gap / 2)}
                />
              );
            })}
          </g>
          <line
            className={styles.marker}
            data-active={Boolean(current && count)}
            x1="120"
            x2="120"
            y1="1"
            y2="15"
            style={{ "--marker-angle": `${markerAngle}deg`, stroke: current?.color } as CSSProperties}
          />
        </svg>
        <div className={styles.center} aria-live="polite">
          <span>{current ? `${share}%` : count}</span>
          <span>{current ? `${current.label} · ${count} solved` : "problems solved"}</span>
        </div>
      </div>

      <div className={styles.summary}>
        <h3 id="difficulty-chart-title">LeetCode by difficulty</h3>
        <p>Select a difficulty to see its share of solved problems.</p>
        <div className={styles.legend} role="group" aria-label="Highlight a difficulty">
          {difficulties.map(({ key, label, color }) => (
            <button
              key={key}
              type="button"
              aria-pressed={selected === key}
              onClick={() => setSelected((value) => value === key ? null : key)}
            >
              <span className={styles.dot} style={{ background: color }} aria-hidden="true" />
              <span>{label}</span>
              <strong>{stats[key]}</strong>
              <span className={styles.share} aria-hidden="true" style={{ "--share": `${toShare(stats[key])}%`, "--segment-color": color } as CSSProperties} />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
