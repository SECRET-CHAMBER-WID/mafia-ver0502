/**
 * Compact metric display used throughout the admin dashboard.
 * `accent` selects from a small palette of border/text color combos.
 */
const PALETTE = {
  amber: { border: "border-amber-500/30", text: "text-amber-300" },
  cyan: { border: "border-cyan-400/30", text: "text-cyan-300" },
  rose: { border: "border-rose-500/30", text: "text-rose-300" },
  white: { border: "border-white/10", text: "text-white/80" },
};

export function StatCard({ label, value, icon: Icon, accent = "amber" }) {
  const c = PALETTE[accent] || PALETTE.amber;
  return (
    <div className={`border ${c.border} bg-white/[0.02] p-3 anim-fade-up`}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[10px] text-white/50 tracking-[0.2em]">{label}</span>
        <Icon className={`w-3.5 h-3.5 ${c.text}`} />
      </div>
      <div className={`text-xl font-bold ${c.text}`}>{value}</div>
    </div>
  );
}
