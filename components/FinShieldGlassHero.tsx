"use client";

import { useId, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import frame from "./RagGlassHero.module.css";
import styles from "./FinShieldGlassHero.module.css";

const nodes = [[134,257],[217,174],[310,215],[421,156],[491,249],[445,372],[339,410],[218,365],[298,303]];
const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[2,8],[8,5],[8,7],[1,7],[4,8]];

export function FinShieldAnimation({ preview = false }: { preview?: boolean }) {
  const id = useId().replaceAll(":", "");
  return <div className={preview ? styles.previewScene : `${frame.scene} ${styles.scene}`} aria-hidden="true">
    <svg viewBox={preview ? "0 0 620 110" : "0 0 620 620"} fill="none" focusable="false">
      <defs>
        <linearGradient id={`${id}-glass`} x2=".8" y2="1"><stop stopColor="var(--accent2)" stopOpacity=".21" /><stop offset="1" stopColor="var(--teal)" stopOpacity=".035" /></linearGradient>
        <radialGradient id={`${id}-glow`}><stop stopColor="var(--accent2)" stopOpacity=".17" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
      </defs>
      {preview ? <>
        <path d="m24 73 65-32 66 26 72-43 75 35 74-23 72 38 70-28 68 19" stroke="var(--accent2)" strokeOpacity=".26" />
        <path className={styles.signal} pathLength="100" d="m24 73 65-32 66 26 72-43 75 35 74-23 72 38 70-28 68 19" stroke="var(--teal)" strokeWidth="2" />
        {[[89,41],[155,67],[227,24],[302,59],[376,36],[448,74],[518,46]].map(([x,y],i)=><circle key={i} className={styles.node} style={{animationDelay:`${-i}s`}} cx={x} cy={y} r={i===3?6:3} fill="var(--accent2)" />)}
        <text x="24" y="100" fontFamily="monospace" fontSize="9" letterSpacing="1.5" fill="var(--muted)">SIGNALS → EVIDENCE → REVIEW</text>
      </> : <>
        <circle cx="310" cy="310" r="288" fill={`url(#${id}-glow)`} />
        <g className={styles.orbit}><circle cx="310" cy="310" r="255" stroke="var(--accent2)" strokeOpacity=".18" strokeDasharray="2 15" /><circle cx="565" cy="310" r="4" fill="var(--teal)" /></g>
        <g className={styles.network}>
          <rect x="81" y="120" width="461" height="345" rx="44" fill={`url(#${id}-glass)`} stroke="var(--accent2)" strokeOpacity=".3" />
          <path d="M105 158h138m-138 13h70" stroke="var(--accent2)" strokeOpacity=".3" strokeLinecap="round" strokeWidth="2" />
          {edges.map(([a,b],i)=><path key={i} d={`M${nodes[a].join(' ')} ${nodes[b].join(' ')}`} stroke="var(--accent2)" strokeOpacity=".23" />)}
          <path className={styles.signal} pathLength="100" d="m134 257 83-83 93 41 111-59 70 93-46 123-106 38-121-45-84-108" stroke="var(--teal)" strokeWidth="2" />
          <path className={styles.secondary} pathLength="100" d="m217 174 1 191 80-62 193-54" stroke="var(--accent2)" strokeWidth="2" />
          {nodes.map(([x,y],i)=><g key={i}>
            <circle cx={x} cy={y} r={i===8?31:13} fill={`url(#${id}-glass)`} stroke="var(--accent2)" strokeOpacity=".45" />
            <circle className={styles.node} style={{animationDelay:`${-i*.8}s`}} cx={x} cy={y} r={i===8?8:4} fill={i%3===0?'var(--teal)':'var(--accent2)'} />
            {i%3===0&&<circle className={styles.ripple} style={{animationDelay:`${-i}s`,transformOrigin:`${x}px ${y}px`}} cx={x} cy={y} r="20" stroke="var(--teal)" strokeOpacity=".3" />}
          </g>)}
        </g>
        <g transform="translate(378 410)"><g className={styles.evidence}>
          <rect width="154" height="103" rx="26" fill={`url(#${id}-glass)`} stroke="var(--accent2)" strokeOpacity=".5" />
          <path d="m20 26 20-8 20 8v17q0 18-20 29-20-11-20-29Z" fill={`url(#${id}-glass)`} stroke="var(--teal)" strokeOpacity=".65" />
          <path d="m30 42 8 8 17-19M80 31h48m-48 14h33m-33 14h41" stroke="var(--teal)" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
          <text x="23" y="88" fill="var(--accent2)" fontSize="8" fontFamily="monospace" letterSpacing="1.5">EVIDENCE IN CONTEXT</text>
        </g></g>
        <g transform="translate(104 483)"><rect width="185" height="49" rx="22" fill={`url(#${id}-glass)`} stroke="var(--accent2)" strokeOpacity=".25" /><path d="m17 29 17-8 16 5 16-15 17 14 17-6 22 7" stroke="var(--teal)" strokeOpacity=".5" strokeWidth="1.5" /><circle className={styles.node} cx="151" cy="24" r="4" fill="var(--teal)" /></g>
        <text x="180" y="577" fill="var(--accent2)" fontSize="10" fontFamily="monospace" letterSpacing="2">FOLLOW THE SIGNAL. REVIEW THE EVIDENCE.</text>
      </>}
    </svg>
  </div>;
}

export default function FinShieldGlassHero({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return <section className={frame.panel} aria-labelledby="finshield-project-heading" data-paused={paused}>
    <FinShieldAnimation /><div className={frame.sheen} aria-hidden="true" /><div className={frame.content}>{children}</div>
    <button className={frame.motionControl} type="button" onClick={()=>setPaused(value=>!value)} aria-pressed={paused} aria-label={paused ? "Play FinShield animation" : "Pause FinShield animation"}>{paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}<span>Evidence in motion</span></button>
  </section>;
}
