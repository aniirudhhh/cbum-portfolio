interface MetricTile {
  value: string;
  label: string;
  compactValue?: boolean;
}

function CaseStudyTiles({ title, tiles }: { title: string; tiles: MetricTile[] }) {
  return (
    <div className="w-full min-w-0 bg-[#0E0E10] text-white rounded-2xl md:rounded-[24px] border border-white/10 p-4 sm:p-6 xl:p-8 flex flex-col justify-between shadow-2xl relative select-none font-sans">
      <div className="pb-5 border-b border-white/10">
        <h4 className="font-display text-base md:text-lg font-bold tracking-tight text-white normal-case md:uppercase">
          {title}
        </h4>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 pt-6">
        {tiles.map((tile, index) => (
          <div key={index} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col">
            <span
              className={`font-display font-bold tracking-tight text-white ${
                tile.compactValue ? "text-xl sm:text-2xl leading-tight mt-1" : "text-3xl sm:text-4xl"
              }`}
            >
              {tile.value}
            </span>
            <span className="text-sm md:text-xs text-white/70 md:text-white/60 mt-1.5 font-medium leading-snug">
              {tile.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LightBiteVisual() {
  return (
    <CaseStudyTiles
      title="LightBite"
      tiles={[
        { value: "300+", label: "customers served" },
        { value: "20+", label: "customer interviews" },
        { value: "5 to 3", label: "ordering steps" },
        { value: "22%", label: "higher average order value" },
      ]}
    />
  );
}

export function NumeroUnoVisual() {
  return (
    <CaseStudyTiles
      title="Numero Uno"
      tiles={[
        { value: "16+", label: "articles published" },
        { value: "~14%", label: "better ad click-through rate (relative)" },
        { value: "10-part", label: "AI visibility blog series planned", compactValue: true },
        { value: "30-day", label: "website plan", compactValue: true },
      ]}
    />
  );
}

export function ZeptoAssistVisual() {
  return (
    <CaseStudyTiles
      title="ZeptoAssist AI"
      tiles={[
        { value: "40+", label: "public reviews read" },
        { value: "5", label: "main problems found" },
        { value: "Rs. 500", label: "proposed auto-refund limit", compactValue: true },
        { value: "Under 3 min", label: "target (estimated 35 min today)", compactValue: true },
      ]}
    />
  );
}
