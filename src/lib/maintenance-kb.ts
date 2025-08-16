export type Guide = { id: string; models: string[]; title: string; steps: string[]; keywords: string[] };

const KB: Guide[] = [
  {
    id: "chain-clean-lube",
    models: ["classic-350","pulsar-150","cb350"],
    title: "Chain clean & lube (roadside)",
    steps: [
      "Main stand or paddock stand; rotate wheel by hand.",
      "Spray cleaner; brush; avoid rotor/tyre overspray.",
      "Wipe dry; apply lube to inner chain while rotating.",
      "Check slack (typ. 20–30 mm); adjust if needed."
    ],
    keywords: ["chain noise","squeak","chain","maintenance","lube"]
  },
  {
    id: "wont-start-after-rain",
    models: ["classic-350","pulsar-150","cb350"],
    title: "Won’t start after rain (quick checks)",
    steps: [
      "Toggle kill-switch; ensure battery terminals are tight.",
      "Dry spark plug cap; check for water ingress.",
      "Air filter not soaked; side-stand switch not stuck.",
      "If cranks weak → jump-start; if heavy misfire → stop and call mechanic."
    ],
    keywords: ["won't start","rain","misfire","ignition","start"]
  }
];

export function searchKB({ model, symptom }: { model?: string; symptom: string }) {
  const q = symptom.toLowerCase();
  const score = (g: Guide) =>
    (g.keywords.some(k => q.includes(k)) ? 2 : 0) + (model && g.models.includes(model) ? 1 : 0);
  return KB.map(g => ({ g, s: score(g) })).filter(x => x.s > 0).sort((a,b)=>b.s-a.s).map(x=>x.g);
}