"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border bg-surface-card shadow-sm">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ borderTop: i ? "1px solid var(--border)" : "none" }}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              style={{ background: "transparent", cursor: "pointer" }}
            >
              <span style={{ font: "var(--text-h3)", color: "var(--foreground)" }}>{it.q}</span>
              <ChevronDown
                size={18}
                color="var(--muted-foreground)"
                style={{
                  flex: "none",
                  transform: isOpen ? "rotate(180deg)" : "none",
                  transition: "transform var(--dur-base) var(--ease-standard)",
                }}
              />
            </button>
            <div
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transition: "grid-template-rows var(--dur-base) var(--ease-standard)",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <p
                  style={{
                    font: "var(--text-body)",
                    color: "var(--muted-foreground)",
                    lineHeight: 1.6,
                    margin: 0,
                    padding: "0 20px 18px",
                  }}
                >
                  {it.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
