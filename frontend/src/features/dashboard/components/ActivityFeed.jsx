import {
    Activity,
    Rocket,
    ShieldAlert,
    FolderKanban,
    Pencil,
    Trash2,
    CheckCircle2,
    CircleHelp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const getActivityConfig = (action = "") => {
    const value = action.toLowerCase();

    if (value.includes("deploy")) {
        return {
            icon: Rocket,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
        };
    }

    if (value.includes("incident")) {
        return {
            icon: ShieldAlert,
            color: "text-orange-400",
            bg: "bg-orange-400/10",
        };
    }

    if (value.includes("delete") || value.includes("remove")) {
        return {
            icon: Trash2,
            color: "text-red-400",
            bg: "bg-red-400/10",
        };
    }

    if (value.includes("update") || value.includes("edit")) {
        return {
            icon: Pencil,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
        };
    }

    if (value.includes("resolve") || value.includes("success")) {
        return {
            icon: CheckCircle2,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
        };
    }

    if (value.includes("project") || value.includes("create")) {
        return {
            icon: FolderKanban,
            color: "text-purple-400",
            bg: "bg-purple-400/10",
        };
    }

    return {
        icon: CircleHelp,
        color: "text-zinc-400",
        bg: "bg-zinc-400/10",
    };
};

const formatAction = (action = "") => {
    if (!action) return "Workspace activity";

    return action
        .replace(/[_-]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (char) => char.toUpperCase());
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

const ActivityFeed = ({ activities = [] }) => {
    const navigate = useNavigate();

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-white">
                        Activity Feed
                    </h3>

                    <p className="mt-1 text-xs text-zinc-500">
                        Latest workspace events
                    </p>
                </div>

                <Activity size={17} className="text-zinc-500" />
            </div>

            {activities.length === 0 ? (
                <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                    <div className="mb-3 rounded-xl bg-white/[0.04] p-3">
                        <Activity size={22} className="text-zinc-500" />
                    </div>

                    <p className="text-sm font-medium text-zinc-300">
                        No recent activity
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                        Your workspace activities will appear here.
                    </p>
                </div>
            ) : (
                <div className="space-y-5">
                    {activities.map((activity, index) => {
                        const config = getActivityConfig(activity.action);
                        const Icon = config.icon;

                        return (
                            <div
                                key={activity._id}
                                className="relative flex gap-3"
                            >
                                {index !== activities.length - 1 && (
                                    <span className="absolute left-[15px] top-9 h-8 w-px bg-white/[0.07]" />
                                )}

                                <div
                                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${config.bg} ${config.color}`}
                                >
                                    <Icon size={15} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-medium text-zinc-200">
                                        {formatAction(activity.action)}
                                    </p>

                                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                                        {activity.description || "No description available"}
                                    </p>

                                    {activity.project?.name && (
                                        <p className="mt-1 text-[10px] text-zinc-600">
                                            Project: {activity.project.name}
                                        </p>
                                    )}

                                    <p className="mt-2 text-[10px] text-zinc-600">
                                        {formatTimeAgo(activity.createdAt)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <button
                type="button"
                onClick={() => navigate("/activity")}
                className="mt-6 w-full rounded-lg border border-white/[0.07] py-2.5 text-xs font-medium text-zinc-400 transition hover:border-white/15 hover:text-white"
            >
                View activity history
            </button>
        </div>
    );
};

export default ActivityFeed;