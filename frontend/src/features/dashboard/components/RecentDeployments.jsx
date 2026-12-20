import {
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    XCircle,
    Rocket,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const statusConfig = {
    success: {
        label: "Success",
        icon: CheckCircle2,
        className: "text-emerald-400 bg-emerald-400/10",
    },
    failed: {
        label: "Failed",
        icon: XCircle,
        className: "text-red-400 bg-red-400/10",
    },
    pending: {
        label: "Pending",
        icon: Clock3,
        className: "text-blue-400 bg-blue-400/10",
    },
};

const formatTimeAgo = (date) => {
    if (!date) return "Date unavailable";

    const timestamp = new Date(date).getTime();

    if (Number.isNaN(timestamp)) return "Date unavailable";

    const diff = Math.max(0, Date.now() - timestamp);

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hr ago`;
    if (days < 7) return `${days} days ago`;

    return new Date(timestamp).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const RecentDeployments = ({ deployments = [] }) => {
    const navigate = useNavigate();

    return (
        <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#11141a]">
            <div className="flex items-center justify-between border-b border-white/[0.07] p-5">
                <div>
                    <h3 className="text-sm font-semibold text-white">
                        Recent Deployments
                    </h3>

                    <p className="mt-1 text-xs text-zinc-500">
                        Latest deployment activity
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/deployments")}
                    className="flex items-center gap-1 text-xs font-medium text-emerald-400 transition hover:text-emerald-300"
                >
                    View all <ArrowUpRight size={14} />
                </button>
            </div>

            {deployments.length === 0 ? (
                <div className="flex min-h-[220px] flex-col items-center justify-center px-5 text-center">
                    <div className="mb-3 rounded-xl bg-white/[0.04] p-3">
                        <Rocket size={22} className="text-zinc-500" />
                    </div>

                    <p className="text-sm font-medium text-zinc-300">
                        No deployments yet
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                        Your recent deployments will appear here.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/deployments")}
                        className="mt-4 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                    >
                        Create your first deployment
                    </button>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[620px] text-left">
                        <thead>
                            <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wider text-zinc-600">
                                <th className="px-5 py-3 font-medium">Project</th>
                                <th className="px-5 py-3 font-medium">Environment</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium">Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {deployments.map((deployment) => {
                                const config =
                                    statusConfig[deployment.status] || statusConfig.pending;

                                const Icon = config.icon;

                                return (
                                    <tr
                                        key={deployment._id}
                                        className="border-b border-white/[0.04] last:border-0 transition hover:bg-white/[0.02]"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="text-xs font-medium text-zinc-200">
                                                {deployment.project?.name || "Unknown Project"}
                                            </p>

                                            <p className="mt-1 text-[10px] text-zinc-600">
                                                {deployment.version || "No version"}
                                                {" · "}
                                                {deployment._id
                                                    ? `DEP-${deployment._id.slice(-6).toUpperCase()}`
                                                    : "Deployment"}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-xs capitalize text-zinc-400">
                                            {deployment.environment || "N/A"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-medium ${config.className}`}
                                            >
                                                <Icon size={12} />
                                                {config.label}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-xs text-zinc-500">
                                            {formatTimeAgo(
                                                deployment.deployedAt || deployment.createdAt
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RecentDeployments;