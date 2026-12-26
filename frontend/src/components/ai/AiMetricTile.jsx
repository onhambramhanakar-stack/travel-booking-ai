import AiShellPanel from "./AiShellPanel";

const toneMap = {
  amber: {
    badge: "bg-amber-500/15 text-amber-200",
    value: "text-amber-100"
  },
  emerald: {
    badge: "bg-emerald-500/15 text-emerald-200",
    value: "text-emerald-100"
  },
  cyan: {
    badge: "bg-cyan-500/15 text-cyan-200",
    value: "text-cyan-100"
  },
  slate: {
    badge: "bg-slate-100/10 text-slate-200",
    value: "text-white"
  }
};

export default function AiMetricTile({ icon: Icon, label, value, helper, tone = "amber" }) {
  const palette = toneMap[tone] || toneMap.amber;

  return (
    <AiShellPanel className="p-4">
      <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${palette.badge}`}>
        <Icon />
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.28em] text-slate-300">{label}</p>
      <p className={`mt-2 text-2xl font-black ${palette.value}`}>{value}</p>
      {helper ? <p className="mt-2 text-sm leading-6 text-slate-300">{helper}</p> : null}
    </AiShellPanel>
  );
}
