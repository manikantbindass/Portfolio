"use client";

import { useId, useRef, useState } from "react";
import { Type } from "lucide-react";
import { setOliveTypography, useOliveTypography } from "@/lib/appearance";
import { oliveTypography } from "@/lib/olive-typography";
import styles from "./OliveTypographyPicker.module.css";

export default function OliveTypographyPicker() {
  const typography = useOliveTypography();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  return (
    <div
      className={styles.picker}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={`icon-button palette-toggle ${styles.trigger}`}
        aria-label="Olive typography"
        title="Olive typography"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((visible) => !visible)}
      >
        <Type size={18} aria-hidden="true" />
      </button>
      <fieldset id={id} className={styles.options} hidden={!open}>
        <legend className="sr-only">Font pairing</legend>
        {oliveTypography.map(({ id: value, heading, body }) => (
          <label key={value} className={styles.option}>
            <input
              type="radio"
              name={id}
              value={value}
              checked={typography === value}
              onChange={() => setOliveTypography(value)}
            />
            <span>
              <strong>{heading}</strong>
              <small>{body}</small>
            </span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
