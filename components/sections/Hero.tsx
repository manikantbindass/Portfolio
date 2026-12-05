"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Hero.module.css";
import { usePortfolioStats } from "@/components/StatsProvider";
import { projects } from "@/lib/projects";
import { Download, ArrowRight, Sparkles, Braces, Network } from "lucide-react";

const ROLES = [
  "AI Augmented Full Stack Developer",
  "Blockchain Developer",
  "Backend and DevSecOps",
];

export default function Hero() {
  const { lc } = usePortfolioStats();
  const quickStats = [
    { label: "Projects showcased", value: String(projects.length), color: "var(--accent)" },
    { label: "LeetCode solved", value: lc.total, color: "var(--accent2)" },
    { label: "Public repositories", value: "30+", color: "var(--teal)" },
  ];

  return (
    <section
      id="hero"
      className={styles.hero}
    >
      <div className={styles.orbit} aria-hidden="true">
        <span className={styles.orbitRing} />
        <span className={styles.orbitRing} />
        <span className={styles.orbitRing} />
      </div>
      <div className={styles.portrait} data-image-reveal>
        <Image
          src="/profile-hero-cutout.webp"
          alt="Manikant Kumar"
          fill
          loading="eager"
          fetchPriority="high"
          className={styles.portraitImage}
          sizes="(max-width: 900px) 100vw, 70vw"
          onLoad={(event) => {
            const frame = event.currentTarget.parentElement;
            if (frame) frame.dataset.ready = "";
          }}
        />
      </div>
      <div className={styles.apertureLight} aria-hidden="true" />
      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.layout}>
        {/* ── LEFT: Text ── */}
        <div className={styles.copy}>
          {/* Badge */}
          <div>
            <div className={`${styles.availability} inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--muted)]`}>
              <span className="w-2 h-2 rounded-full bg-[var(--teal)] animate-pulse-soft" />
              Available for freelance &amp; full-time
            </div>
          </div>

          {/* Name */}
          <div>
            <p className="section-label mb-2">Hello, I&apos;m</p>
            <h1
              id="hero-heading"
              className={`${styles.name} font-bold leading-none tracking-tight text-[var(--fg)]`}
            >
              Manikant <span className="gradient-text">Kumar</span>
            </h1>
          </div>

          <div className={styles.role}>
            <p>{ROLES[0]}</p>
            <ul aria-label="Additional roles">
              {ROLES.slice(1).map((role) => <li key={role}>{role}</li>)}
            </ul>
          </div>

          {/* Tagline */}
          <p
            className="text-[var(--muted)] leading-relaxed max-w-lg"
            style={{ fontSize: "1.05rem" }}
          >
            I build AI-powered applications, thoughtful backend systems, and
            useful web experiences. Explore the code, architecture, and
            decisions behind my work.
          </p>

          <ul className={styles.focusAreas} aria-label="Engineering focus">
            <li><Sparkles size={14} aria-hidden /> Applied AI</li>
            <li><Braces size={14} aria-hidden /> Full Stack</li>
            <li><Network size={14} aria-hidden /> Web3</li>
          </ul>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <motion.a
              href="#projects"
              data-magnetic
              className="flex items-center gap-2 text-sm font-semibold text-[var(--action-ink)] px-6 py-3 rounded-2xl transition-all"
              style={{
                background: "var(--action-fill)",
                boxShadow: "0 8px 24px color-mix(in srgb, var(--accent-deep) 28%, transparent)",
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Projects <ArrowRight size={15} />
            </motion.a>
            <motion.a
              href="#resumes"
              data-magnetic
              className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)] px-6 py-3 rounded-2xl glass border border-white/10"
              whileHover={{
                scale: 1.04,
                y: -2,
                borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              <Download size={15} /> View Resumes
            </motion.a>
            <motion.a
              href="#contact"
              data-magnetic
              className="flex items-center gap-2 text-sm font-semibold text-[var(--teal)] px-6 py-3 rounded-2xl border border-[var(--teal)]/25"
              whileHover={{
                scale: 1.04,
                y: -2,
                borderColor: "color-mix(in srgb, var(--teal) 50%, transparent)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              Contact Me
            </motion.a>
          </div>

          {/* Quick stats */}
          <div className={styles.quickStats}>
            {quickStats.map((s) => (
              <div
                key={s.label}
                className={styles.quickStat}
              >
                <span
                  className="font-bold text-xl text-[var(--fg)]"
                  style={{ color: s.color }}
                >
                  {s.value}
                </span>
                <span className="text-[10px] text-[var(--muted)] font-medium">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          <a href="#stats" className={styles.statsSource}>{lc.source} · Data sources &amp; verification <ArrowRight size={11} aria-hidden /></a>
          <motion.button
            onClick={() => window.dispatchEvent(new CustomEvent("openChatbot"))}
            className={`${styles.assistant} glass`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles size={15} aria-hidden />
            Ask my assistant
            <ArrowRight size={14} aria-hidden />
          </motion.button>

        </div>

      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-[var(--border)] flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[var(--accent)] opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
