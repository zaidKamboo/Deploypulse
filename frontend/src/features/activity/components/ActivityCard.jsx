import {
    Activity,
    FolderKanban,
    User,
    Clock,
    Rocket,
    AlertTriangle,
    PlusCircle,
    Pencil,
    Trash2,
    CheckCircle2,
    Settings,
} from "lucide-react";

const getActionConfig = (action = "") => {
    const normalizedAction = action.toLowerCase();

    if (
        normalizedAction.includes("deploy") ||
        normalizedAction.includes("deployment")
    ) {
        return {
            icon: Rocket,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
            border: "border-blue-400/20",
        };
    }

    if (
        normalizedAction.includes("incident") ||
        normalizedAction.includes("error")
    ) {
        return {
            icon: AlertTriangle,
            color: "text-red-400",
            bg: "bg-red-400/10",
            border: "border-red-400/20",
        };
    }

    if (
        normalizedAction.includes("create") ||
        normalizedAction.includes("created")
    ) {
        return {
            icon: PlusCircle,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
            border: "border-emerald-400/20",
        };
    }

    if (
        normalizedAction.includes("update") ||
        normalizedAction.includes("updated")
    ) {
        return {
            icon: Pencil,
            color: "text-yellow-400",
            bg: "bg-yellow-400/10",
            border: "border-yellow-400/20",
        };
    }

    if (
        normalizedAction.includes("delete") ||
        normalizedAction.includes("deleted")
    ) {
        return {
            icon: Trash2,
            color: "text-red-400",
            bg: "bg-red-400/10",
            border: "border-red-400/20",
        };
    }

    if (
        normalizedAction.includes("resolve") ||
        normalizedAction.includes("success")
    ) {
        return {
            icon: CheckCircle2,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
            border: "border-emerald-400/20",
        };
    }

    return {
        icon: Settings,
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        border: "border-purple-400/20",
    };
};

const formatDate = (date) => {
    if (!date) return "Unknown date";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Unknown date";
    }

    return parsedDate.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const getRelativeTime = (date) => {
    if (!date) return "";

    const timestamp = new Date(date).getTime();

    if (Number.isNaN(timestamp)) return "";

    const difference = Date.now() - timestamp;

    const minutes = Math.floor(difference / 60000);
    const hours = Math.floor(difference / 3600000);
    const days = Math.floor(difference / 86400000);

    if (minutes < 1 && difference >= 0) return "Just now";
    if (minutes < 60 && minutes >= 0) return `${minutes}m ago`;
    if (hours < 24 && hours >= 0) return `${hours}h ago`;
    if (days >= 0) return `${days}d ago`;

    return formatDate(date);
};

const ActivityCard = ({ activity }) => {
    if (!activity) return null;

    const config = getActionConfig(activity.action);
    const Icon = config.icon;

    const userName = activity.user?.name || "Unknown User";
    const projectName = activity.project?.name || "General Activity";

    return (
        <article className="group relative flex gap-4 rounded-xl border border-white/[0.07] bg-[#11141a] p-4 transition-colors hover:border-white/[0.13] sm:p-5">

            {/* Timeline Icon */}
            <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${config.border} ${config.bg}`}
            >
                <Icon size={19} className={config.color} />
            </div>

            {/* Activity Content */}
            <div className="min-w-0 flex-1">

                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                        <h3 className="break-words text-sm font-semibold text-white">
                            {activity.action || "Activity"}
                        </h3>

                        <p className="mt-1 break-words text-sm leading-5 text-zinc-400">
                            {activity.description || "No description available."}
                        </p>
                    </div>

                    <span className="shrink-0 text-[11px] font-medium text-zinc-500">
                        {getRelativeTime(activity.createdAt)}
                    </span>
                </div>

                {/* Metadata */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3">

                    <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-500">
                        <User size={13} className="shrink-0" />
                        <span className="max-w-[140px] truncate">
                            {userName}
                        </span>
                    </div>

                    <div className="flex min-w-0 items-center gap-1.5 text-xs text-zinc-500">
                        <FolderKanban size={13} className="shrink-0" />
                        <span className="max-w-[140px] truncate">
                            {projectName}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                        <Clock size={13} />
                        <span>{formatDate(activity.createdAt)}</span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default ActivityCard;