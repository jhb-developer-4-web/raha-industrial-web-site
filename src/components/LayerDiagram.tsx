"use client";

import { useState } from "react";

const LAYERS = {
  S: { name: "Spunbond", role: "Continuous filaments that give strength and a soft hand" },
  M: { name: "Meltblown", role: "Very fine fibres that form the barrier" },
};

const FABRICS = ["SMS", "SMMS", "SSMMS"] as const;

/** What the fabric codes on the pack lists actually mean, layer by layer. */
export default function LayerDiagram() {
  const [fabric, setFabric] = useState<(typeof FABRICS)[number]>("SMS");
  const layers = fabric.split("") as (keyof typeof LAYERS)[];

  return (
    <div className="layers">
      <div className="segmented" role="group" aria-label="Nonwoven fabric construction">
        {FABRICS.map((f) => (
          <button key={f} type="button" aria-pressed={f === fabric} onClick={() => setFabric(f)}>
            {f}
          </button>
        ))}
      </div>
      <ol className="stack" aria-live="polite" aria-label={`${fabric} layers, outer face first`}>
        {layers.map((l, i) => (
          <li key={`${fabric}-${i}`} style={{ "--i": i } as React.CSSProperties}>
            <span className={`slab slab-${l}`} aria-hidden="true" />
            <span className="leader" aria-hidden="true" />
            <span className="slab-label">
              <strong>{LAYERS[l].name}</strong>
              <span>{LAYERS[l].role}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
