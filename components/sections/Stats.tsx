"use client";
import { motion } from "framer-motion";
import { usePortfolioStats } from "@/components/StatsProvider";
import { usePortfolioPalette } from "@/lib/appearance";
import DifficultyChart from "@/components/sections/DifficultyChart";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
function Source({
  provider,
  source,
  verifiedAt,
}: {
  provider: string;
  source: string;
  verifiedAt: string;
}) {
  return (
    <p className="source-note">
      {provider} · {source}
      <br />
      Last verified{" "}
      <time dateTime={verifiedAt}>
        {new Date(verifiedAt).toISOString().slice(0, 16).replace("T", " ")} UTC
      </time>{" "}
      · Refreshes every 6 hours
    </p>
  );
}
export default function Stats() {
  const { lc, gh } = usePortfolioStats();
  const languages = gh.languages ?? [];
  const mostRepos = Math.max(1, ...languages.map(({ count }) => count));
  const contributionColor = {
    classic: "818cf8",
    warm: "795541",
    premium: "58684d",
  }[usePortfolioPalette()];
  return (
    <section id="stats" className="section-pad">
      <div className="content-width">
        <p className="section-label">Consistency, in code</p>
        <h2 className="section-heading">
          Practice meets <span className="gradient-text">progress.</span>
        </h2>
        <div className="stats-layout">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass metric-card"
          >
            <div className="eyebrow-row">
              <span>01 / PROBLEM SOLVING</span>
              <a
                href="https://leetcode.com/u/manikantbindass/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LeetCode ↗
              </a>
            </div>
            <div className="big-number">
              <AnimatedCounter to={lc.total} />
              <span>problems solved</span>
            </div>
            <div className="difficulty-list">
              {[
                ["Easy", lc.easy],
                ["Medium", lc.medium],
                ["Hard", lc.hard],
              ].map(([name, count], i) => (
                <div key={name}>
                  <div>
                    <span>{name}</span>
                    <strong>{count}</strong>
                  </div>
                  <div className="difficulty-track">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${lc.total ? (Number(count) / lc.total) * 100 : 0}%`,
                      }}
                      viewport={{ once: true }}
                      style={{
                        background: [
                          "var(--teal)",
                          "var(--gold)",
                          "var(--rose)",
                        ][i],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {lc.rating && (
              <p className="rating">
                Contest rating <strong>{lc.rating.toFixed(1)}</strong>
              </p>
            )}
            <Source {...lc} />
          </motion.article>
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass metric-card"
          >
            <div className="eyebrow-row">
              <span>02 / BUILDING IN PUBLIC</span>
              <a
                href="https://github.com/manikantbindass"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </div>
            <div className="big-number">
              <AnimatedCounter to={gh.repos} />
              <span>public repositories</span>
            </div>
            <p>
              {gh.followers} followers · Code, experiments, and project
              documentation.
            </p>
            {languages.length > 0 && (
              <div className="language-chart">
                <p id="language-chart-title">Primary language by non-fork public repository</p>
                <ul aria-labelledby="language-chart-title">
                  {languages.map(({ name, count }) => (
                    <li key={name}>
                      <span>{name}</span>
                      <span className="language-chart-track" aria-hidden="true">
                        <motion.span
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.55, ease: "easeOut" }}
                          style={{ width: `${(count / mostRepos) * 100}%` }}
                        />
                      </span>
                      <strong>{count}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Source {...gh} />
          </motion.article>
        </div>
        <DifficultyChart stats={lc} />
        <div className="glass contribution-card">
          <h3>Small steps. A visible trail.</h3>
          <p>
            Contribution chart supplied by ghchart; availability and refresh
            timing depend on that service.
          </p>
          <a
            href="https://github.com/manikantbindass"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              key={contributionColor}
              src={`https://ghchart.rshah.org/${contributionColor}/manikantbindass`}
              alt="Manikant Kumar's public GitHub contribution calendar"
              width="1000"
              height="160"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.hidden = true;
              }}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
