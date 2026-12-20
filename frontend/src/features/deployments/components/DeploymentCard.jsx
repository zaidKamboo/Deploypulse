import {
    Rocket,
    GitBranch,
    Calendar,
    User,
    ExternalLink,
    CheckCircle2,
    XCircle,
    Clock,
    MoreVertical,
} from "lucide-react";

const statusConfig = {
    success: {
        label: "Successful",
        icon: CheckCircle2,
        className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    failed: {
        label: "Failed",
        icon: XCircle,
        className: "bg-red-500/10 text-red-400 border-red-500/20",
    },
    pending: {
        label: "Pending",
        icon: Clock,
        className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
};

const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const DeploymentCard = ({ deployment, onUpdate }) => {
    const status = statusConfig[deployment.status] || statusConfig.pending;
    const StatusIcon = status.icon;

    const projectName =
        typeof deployment.project === "object"
            ? deployment.project?.name
            : "Project";

    const deployedBy =
        typeof deployment.deployedBy === "object"
            ? deployment.deployedBy?.name
            : "Unknown";

    return (
        <article className="rounded-xl border border-white/10 bg-[#11141a] p-5 transition hover:border-white/20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-emerald-500/10 p-3 text-emerald-400">
                        <Rocket size={21} />
                    </div>

                    <div>
                        <h3 className="font-semibold text-white">
                            {projectName || "Untitled Project"}
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            Version: {deployment.version}
                        </p>
                    </div>
                </div>

                <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${status.className}`}
                >
                    <StatusIcon size={14} />
                    {status.label}
                </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <GitBranch size={16} />
                    <span className="capitalize">{deployment.environment}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <User size={16} />
                    <span>{deployedBy || "Unknown"}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar size={16} />
                    <span>{formatDate(deployment.deployedAt || deployment.createdAt)}</span>
                </div>
            </div>

            {deployment.notes && (
                <p className="mt-4 rounded-lg bg-white/[0.03] p-3 text-sm text-gray-400">
                    {deployment.notes}
                </p>
            )}

            {onUpdate && (
                <div className="mt-4 flex justify-end border-t border-white/10 pt-4">
                    <button
                        type="button"
                        onClick={() => onUpdate(deployment)}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
                    >
                        Update Deployment
                        <ExternalLink size={15} />
                    </button>
                </div>
            )}
        </article>
    );
};

export default DeploymentCard;