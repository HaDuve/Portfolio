import Image from "next/image";
import type { StageProject } from "@/lib/projectStage";
import styles from "./StageBackdrop.module.css";

/** A working day in HourDen: start and length in percent, and the project colour. */
const DAY_ROWS: [number, number, string][][] = [
  [[4, 34, "a"], [44, 22, "b"], [70, 30, "c"]],
  [[12, 40, "a"], [58, 46, "c"]],
  [[0, 26, "b"], [32, 38, "a"], [76, 24, "d"]],
  [[8, 52, "c"], [66, 28, "a"]],
  [[2, 30, "a"], [38, 20, "d"], [62, 40, "b"]],
];

/** The world behind each phone. It moves with the film, see StageBackdrop.module.css. */
export function StageBackdrop({
  project,
  priority,
}: {
  project: StageProject;
  priority: boolean;
}) {
  return (
    <div className={styles.backdrop} data-world={project.id} aria-hidden={project.screen !== null}>
      {project.art ? (
        <Image
          src={project.art}
          alt={project.screen ? "" : project.screenAlt}
          width={900}
          height={1400}
          priority={priority}
          draggable={false}
          className={styles.art}
        />
      ) : null}
      {project.id === "budget" ? (
        <>
          <span className={styles.glyphBack}>€</span>
          <span className={styles.glyphFront}>¥</span>
        </>
      ) : null}
      {project.id === "trinkh2o" ? (
        <>
          <span className={styles.waveBack} />
          <span className={styles.waveFront} />
        </>
      ) : null}
      {project.id === "hourden" ? (
        <div className={styles.days}>
          {DAY_ROWS.map((row, index) => (
            <div key={index} className={styles.day}>
              {row.map(([left, width, tone]) => (
                <i key={left} data-tone={tone} style={{ left: `${left}%`, width: `${width}%` }} />
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
