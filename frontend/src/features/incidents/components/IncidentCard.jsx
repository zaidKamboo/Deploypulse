import {
    AlertTriangle,
    CalendarDays,
    User,
    FolderKanban,
    Clock,
    CheckCircle2,
    CircleDot,
    ShieldAlert,
} from "lucide-react";

const severityConfig = {
    low: {
        label: "Low",
        className: "border-blue-400/20 bg-blue-400/10 text-blue-400",
    },
    medium: {
        label: "Medium",
        className: "border-yellow-400/20 bg-yellow-400/10 text-yellow-400",
    },
    high: {
        label: "High",
        className: "border-orange-400/20 bg-orange-400/10 text-orange-400",
    },
    critical: {
        label: "Critical",
        className: "border-red-400/20 bg-red-400/10 text-red-400",
    },
};

const statusConfig = {
    open: {
        label: "Open",
        icon: CircleDot,
        className: "border-red-400/20 bg-red-400/10 text-red-400",
    },
    investigating: {
        label: "Investigating",
        icon: AlertTriangle,
        className: "border-yellow-400/20 bg-yellow-400/10 text-yellow-400",
    },
    resolved: {
        label: "Resolved",
        icon: CheckCircle2,
        className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
    },
};

// Format dates safely
const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const IncidentCard = ({ incident, onUpdate }) => {
    if (!incident) return null;

    const severity =
        severityConfig[incident.severity] || severityConfig.low;

    const status =
        statusConfig[incident.status] || statusConfig.open;

    const StatusIcon = status.icon;

    const projectName =
        incident.project?.name || "Unknown Project";

    const createdBy =
        incident.createdBy?.name || "Unknown User";

    const assignedTo =
        incident.assignedTo?.name || "Unassigned";

    const incidentId =
        incident._id?.slice(-6).toUpperCase() || "N/A";

    return (
        <article className="group flex min-w-0 flex-col rounded-xl border border-white/[0.07] bg-[#11141a] p-5 transition-colors hover:border-white/[0.12]">

            {/* Header */}
            <div className="flex items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-400/10 bg-red-400/[0.08]">
                    <ShieldAlert
                        size={21}
                        className="text-red-400"
                    />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="break-words font-semibold text-white">
                            {incident.title || "Untitled Incident"}
                        </h3>

                        <span className="shrink-0 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium tracking-wide text-zinc-500">
                            #{incidentId}
                        </span>
                    </div>

                    <div className="mt-1.5 flex min-w-0 items-center gap-1.5 text-xs text-zinc-500">
                        <FolderKanban
                            size={13}
                            className="shrink-0"
                        />

                        <span className="truncate">
                            {projectName}
                        </span>
                    </div>
                </div>
            </div>

            {/* Description */}
            <p className="mt-5 min-h-[60px] break-words text-sm leading-5 text-zinc-400 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] overflow-hidden">
                {incident.description || "No description provided."}
            </p>

            {/* Severity and Status */}
            <div className="mt-5 flex flex-wrap items-center gap-2">

                <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${severity.className}`}
                >
                    <AlertTriangle size={12} />
                    {severity.label} Severity
                </span>

                <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${status.className}`}
                >
                    <StatusIcon size={12} />
                    {status.label}
                </span>
            </div>

            {/* Metadata */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-4 sm:grid-cols-2">

                {/* Reporter */}
                <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-400">
                    <User
                        size={14}
                        className="shrink-0 text-zinc-500"
                    />

                    <span className="truncate">
                        Reported by: {createdBy}
                    </span>
                </div>

                {/* Assigned User */}
                <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-400">
                    <User
                        size={14}
                        className="shrink-0 text-zinc-500"
                    />

                    <span className="truncate">
                        Assigned: {assignedTo}
                    </span>
                </div>

                {/* Created Date */}
                <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-400 sm:col-span-2">
                    <CalendarDays
                        size={14}
                        className="shrink-0 text-zinc-500"
                    />

                    <span>
                        Reported: {formatDate(incident.createdAt)}
                    </span>
                </div>

                {/* Resolved Date */}
                {incident.resolvedAt && (
                    <div className="flex min-w-0 items-center gap-2 text-xs text-emerald-400 sm:col-span-2">
                        <Clock
                            size={14}
                            className="shrink-0"
                        />

                        <span>
                            Resolved: {formatDate(incident.resolvedAt)}
                        </span>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="mt-auto flex justify-end border-t border-white/[0.07] pt-4">
                <button
                    type="button"
                    onClick={() => onUpdate?.(incident)}
                    aria-label={`Update incident: ${incident.title || "Untitled Incident"}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2 text-sm font-medium text-zinc-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.05] hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50"
                >
                    Update Incident
                </button>
            </div>
        </article>
    );
};

export default IncidentCard;