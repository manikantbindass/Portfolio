import Image from "next/image";
import type { Project } from "@/lib/projects";
import DsaCatScene from "@/components/DsaCatScene";
import styles from "./DsaCatScene.module.css";
import { MathLensAnimation } from "./MathLensGlassHero";
import mathStyles from "./MathLensGlassHero.module.css";
import { LedgerShieldAnimation } from "./LedgerShieldGlassHero";
import ledgerStyles from "./LedgerShieldGlassHero.module.css";
import { CityPulseAnimation } from "./CityPulseGlassHero";
import cityStyles from "./CityPulseGlassHero.module.css";
import { KubeSentinelAnimation } from "./KubeSentinelGlassHero";
import kubeStyles from "./KubeSentinelGlassHero.module.css";
import neuroStyles from "./NeuroVisionGlassHero.module.css";
import { RemoteShieldAnimation } from "./RemoteShieldGlassHero";
import remoteStyles from "./RemoteShieldGlassHero.module.css";
import { FinShieldAnimation } from "./FinShieldGlassHero";
import finStyles from "./FinShieldGlassHero.module.css";
export default function ProjectVisual({
  project,
  priority = false,
  showStudyBreak = true,
}: {
  project: Pick<
    Project,
    "slug" | "title" | "screenshots" | "architecture" | "contentStage" | "visualKind"
  >;
  priority?: boolean;
  showStudyBreak?: boolean;
}) {
  const image = project.screenshots[0];
  const showCat = priority && project.slug === "dsa";
  const showChase = showStudyBreak && !priority && project.slug === "dsa";
  if (project.slug === "finshield" && !priority && image) return (
    <div className={finStyles.preview}>
      <div className={`project-image ${finStyles.capture}`}>
        <Image src={image.src} alt={image.caption} fill sizes="(max-width:640px) 100vw, (max-width:1000px) 50vw, 420px" />
      </div>
      <FinShieldAnimation preview />
      <span className={finStyles.captureLabel}>SYNTHETIC WORKSPACE</span>
    </div>
  );
  if (project.slug === "remoteshield" && !priority && image) return (
    <div className={remoteStyles.preview}>
      <div className={`project-image ${remoteStyles.capture}`}>
        <Image src={image.src} alt={image.caption} fill sizes="(max-width:640px) 100vw, (max-width:1000px) 50vw, 420px" />
        <span className="capture-label">ARCHIVED DESKTOP CAPTURE</span>
      </div>
      <RemoteShieldAnimation preview />
    </div>
  );
  if (project.slug === "kubesentinel" && !priority) return (
    <div className={`project-diagram ${kubeStyles.preview}`} aria-label="KubeSentinel animated cluster illustration">
      <KubeSentinelAnimation preview />
      <span className="diagram-label">CLUSTER IN MOTION</span>
      <span className={kubeStyles.previewTitle}>Clear signals.<br />Safer recovery.</span>
      <span className={kubeStyles.previewCaption}>OBSERVE · INVESTIGATE · VERIFY</span>
    </div>
  );
  if (project.slug === "citypulse" && !priority) return (
    <div className={`project-diagram ${cityStyles.preview}`} aria-label="CityPulse animated city illustration">
      <CityPulseAnimation preview />
      <span className="diagram-label">CITY IN MOTION</span>
      <span className={cityStyles.previewTitle}>A city, in<br />perspective.</span>
      <span className={cityStyles.previewCaption}>EVIDENCE · FORECAST · DECISION</span>
    </div>
  );
  if (project.slug === "autoledger" && !priority) return (
    <div className={`project-diagram ${ledgerStyles.preview}`} aria-label="LedgerShield animated resilience illustration">
      <LedgerShieldAnimation preview />
      <span className="diagram-label">RESILIENCE IN MOTION</span>
      <span className={ledgerStyles.previewTitle}>Trust, with<br />evidence.</span>
      <span className={ledgerStyles.previewCaption}>OBSERVE · VERIFY · RECOVER</span>
    </div>
  );
  if (project.slug === "mathlens" && !priority) return (
    <div className={`project-diagram ${mathStyles.preview}`} aria-label="MathLens animated mathematical illustration">
      <MathLensAnimation preview />
      <span className="diagram-label">MATHEMATICS IN MOTION</span>
      <span className={mathStyles.previewTitle}>A clearer<br />view of math.</span>
      <span className={mathStyles.previewCaption}>COMPUTE · LEARN · DISCOVER</span>
    </div>
  );
  return image ? (
    <div className={`project-image${project.slug === "neurovision" && !priority ? ` ${neuroStyles.interfacePreview}` : ""}`}>
      <Image
        src={image.src}
        alt={image.caption}
        fill
        sizes="(max-width:640px) 100vw, (max-width:1000px) 50vw, 420px"
        priority={priority}
      />
      <span className="capture-label">{project.visualKind === "illustration" ? "SOURCE ILLUSTRATION" : "REPOSITORY CAPTURE"}</span>
    </div>
  ) : (
    <div
      className={`project-diagram${showCat ? ` ${styles.diagram}` : ""}`}
      aria-label={showChase ? `${project.title} decorative animal scene` : `${project.title} source structure visualization`}
    >
      {showCat && <DsaCatScene />}
      <span className="diagram-label">
        {showChase ? "STUDY BREAK / IN MOTION" : project.contentStage === "concept"
          ? "PROPOSED WORKFLOW DESIGN"
          : "SYSTEM ARCHITECTURE"}
      </span>
      <span className="diagram-title">{project.title}</span>
      <div className="diagram-nodes">
        {project.architecture.slice(0, 3).map((node, i) => (
          <span key={node}>
            <small>0{i + 1}</small>
            {node}
          </span>
        ))}
      </div>
    </div>
  );
}
