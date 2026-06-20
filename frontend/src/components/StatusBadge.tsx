export default function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-800 ring-amber-200",
    Approved: "bg-blue-100 text-blue-800 ring-blue-200",
    Rejected: "bg-red-100 text-red-800 ring-red-200",
    "In Transit": "bg-purple-100 text-purple-800 ring-purple-200",
    Delivered: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${styles[status] || "bg-slate-100 text-slate-700 ring-slate-200"}`}>
      {status}
    </span>
  );
}
