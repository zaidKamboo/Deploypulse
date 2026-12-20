import { CheckCircle2, AlertCircle } from "lucide-react";

const severityStyles = {
    low: "bg-blue-400/10 text-blue-400 border-blue-400/20",
    medium: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
    high: "bg-orange-400/10 text-orange-400 border-orange-400/20",
    critical: "bg-red-400/10 text-red-400 border-red-400/20",
};

const statusStyles = {
    open: "bg-red-400/10 text-red-400",
    investigating: "bg-yellow-400/10 text-yellow-400",
    resolved: "bg-emerald-400/10 text-emerald-400",
};

const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const RecentIncidents = ({ incidents = [] }) => {
    if (!incidents.length) {
        return (
            <div className="flex flex-col items-center justify-center rounded-lg border border-white/[0.06] py-12 text-center">
                <CheckCircle2
                    size={32}
                    className="mb-3 text-emerald-400"
                />

                <h3 className="text-sm font-medium text-white">
                    No incidents found
                </h3>

                <p className="mt-1 text-xs text-zinc-500">
                    Your workspace currently has no reported incidents.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {incidents.map((incident) => {
                const severity = incident.severity?.toLowerCase();
                const status = incident.status?.toLowerCase();

                return (
                    <div
                        key={incident._id}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-white/[0.12]"
                    >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                            <div className="min-w-0 flex-1">
                                <div className="flex items-start gap-2">
                                    <AlertCircle
                                        size={16}
                                        className="mt-0.5 shrink-0 text-orange-400"
                                    />

                                    <div className="min-w-0">
                                        <h4 className="break-words text-sm font-medium text-white">
                                            {incident.title || "Untitled incident"}
                                        </h4>

                                        <p className="mt-1 text-xs text-zinc-500">
                                            {incident.project?.name || "Unknown project"}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                                    {incident.description || "No description available."}
                                </p>
                            </div>

                            <div className="flex shrink-0 flex-wrap items-center gap-2">
                                <span
                                    className={`rounded-md border px-2 py-1 text-[10px] font-medium capitalize ${severityStyles[severity] ||
                                        "border-white/10 bg-white/5 text-zinc-400"
                                        }`}
                                >
                                    {severity || "Unknown"}
                                </span>

                                <span
                                    className={`rounded-md px-2 py-1 text-[10px] font-medium capitalize ${statusStyles[status] ||
                                        "bg-white/5 text-zinc-400"
                                        }`}
                                >
                                    {status || "Unknown"}
                                </span>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-white/[0.05] pt-3">
                            <p className="text-[11px] text-zinc-500">
                                Created {formatDate(incident.createdAt)}
                            </p>

                            {incident.createdBy?.name && (
                                <p className="text-[11px] text-zinc-500">
                                    By {incident.createdBy.name}
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default RecentIncidents;