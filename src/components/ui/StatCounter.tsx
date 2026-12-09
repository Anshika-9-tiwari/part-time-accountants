import type { CSSProperties } from "react";
import styles from "./motion.module.css";
import { Reveal } from "./Reveal";

type StatCounterProps = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  isSample?: boolean;
};

export function StatCounter({
  value,
  label,
  prefix = "",
  suffix = "",
  isSample = false,
}: StatCounterProps) {
  const animateValue = Number.isInteger(value) && value >= 0 && value < 1000;
  const formatted = new Intl.NumberFormat("en-US").format(value);

  const countStyle = {
    "--pta-count": value,
    "--pta-target": value,
  } as CSSProperties;

  return (
    <Reveal className="stat min-w-0 rounded-box border border-base-300 bg-base-100 p-5">
      <p className="stat-value font-display text-3xl text-primary tabular-nums">
        <span className="sr-only">{prefix}{formatted}{suffix}</span>
        <span aria-hidden="true">
          {prefix}
          {animateValue ? <span className={styles.count} style={countStyle} /> : formatted}
          {suffix}
        </span>
      </p>
      <p className="mt-2 font-semibold">{label}</p>
      {isSample && <p className="mt-1 text-xs text-base-content/75">Illustrative figure</p>}
    </Reveal>
  );
}