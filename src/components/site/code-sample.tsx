"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

export interface Sample {
  label: string;
  code: string;
}

export function CodeSample({ samples }: { samples: Sample[] }) {
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState<number | null>(null);
  const { code } = samples[current]!;

  function show(index: number) {
    setCurrent(index);
    setCopied(null);
  }

  function move(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    const next = (current + step + samples.length) % samples.length;
    show(next);
    tabs.current[next]?.focus();
  }

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(current);
  }

  return (
    <div className="panel min-w-0 overflow-hidden border border-border text-foreground">
      <div className="flex items-center justify-between gap-4 border-b border-border px-6 text-sm font-medium">
        <div role="tablist" aria-label="Language" className="flex gap-5">
          {samples.map((sample, index) => (
            <button
              key={sample.label}
              ref={(tab) => {
                tabs.current[index] = tab;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={index === current}
              aria-controls={`${id}-panel`}
              tabIndex={index === current ? 0 : -1}
              onClick={() => show(index)}
              onKeyDown={move}
              className={`-mb-px border-b-2 py-4 transition-colors ${index === current ? "border-foreground" : "border-transparent text-foreground/60 hover:text-foreground"}`}
            >
              {sample.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => void copy().catch(() => setCopied(null))} className="py-4 text-foreground/70 transition-colors hover:text-foreground">
          {copied === current ? "Copied" : "Copy"}
        </button>
      </div>
      <pre role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${current}`} tabIndex={0} className="overflow-x-auto p-6 font-mono text-[0.8125rem] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
