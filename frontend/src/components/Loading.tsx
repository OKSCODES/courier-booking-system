export default function Loading({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center rounded-3xl border border-slate-200 bg-white p-10 text-sm font-semibold text-slate-500 shadow-sm">
      {label}
    </div>
  );
}
