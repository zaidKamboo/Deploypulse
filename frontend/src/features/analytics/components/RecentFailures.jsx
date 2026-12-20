import {
    AlertTriangle,
    Clock3,
    GitBranch,
    UserRound,
    XCircle,
} from "lucide-react";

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

const getEnvironmentStyle = (environment) => {
    const styles = {
        production:
            "bg-rose-400/[0.08] text-rose-400 border-rose-400/20",
        staging:
            "bg-amber-400/[0.08] text-amber-400 border-amber-400/20",
        development:
            "bg-emerald-400/[0.08] text-emerald-400 border-emerald-400/20",
    };

    return (
        styles[environment?.toLowerCase()] ||
        "bg-white/[0.04] text-zinc-400 border-white/[0.08]"
    );
};

const RecentFailures = ({ data = [], count = 0 }) => {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11141a] transition-colors hover:border-white/[0.12]">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] p-5 sm:p-6">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="rounded-lg border border-rose-400/15 bg-rose-400/[0.08] p-2">
                            <AlertTriangle
                                size={17}
                                className="text-rose-400"
                            />
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            Recent Failed Deployments
                        </h3>
                    </div>

                    <p className="text-sm text-zinc-500">
                        Latest deployment failures requiring attention
                    </p>
                </div>

                <span className="rounded-lg border border-rose-400/20 bg-rose-400/[0.08] px-3 py-2 text-xs font-medium text-rose-400">
                    {count} Failures
                </span>
            </div>

            {/* Failure List */}
            {data.length > 0 ? (
                <div className="divide-y divide-white/[0.05]">
                    {data.map((failure) => (
                        <div
                            key={failure._id}
                            className="p-5 transition-colors hover:bg-white/[0.02] sm:p-6"
                        >
                            <div className="flex items-start gap-3">

                                {/* Failure Icon */}
                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-400/10 bg-rose-400/[0.07]">
                                    <XCircle
                                        size={18}
                                        className="text-rose-400"
                                    />
                                </div>

                                {/* Content */}
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h4 className="truncate text-sm font-semibold text-white">
                                            {failure.project?.name ||
                                                "Unknown Project"}
                                        </h4>

                                        <span
                                            className={`rounded-md border px-2 py-1 text-[10px] font-medium capitalize ${getEnvironmentStyle(failure.environment)}`}
                                        >
                                            {failure.environment || "Unknown"}
                                        </span>
                                    </div>

                                    {/* Version & Date */}
                                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                                        <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                                            <GitBranch size={13} />
                                            {failure.version || "Unknown version"}
                                        </span>

                                        <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                                            <Clock3 size={13} />
                                            {formatDate(failure.deployedAt)}
                                        </span>
                                    </div>

                                    {/* Failure Notes */}
                                    {failure.notes && (
                                        <div className="mt-3 rounded-lg border border-rose-400/10 bg-rose-400/[0.04] px-3 py-2">
                                            <p className="break-words text-xs leading-relaxed text-zinc-400">
                                                {failure.notes}
                                            </p>
                                        </div>
                                    )}

                                    {/* Developer */}
                                    <div className="mt-3 flex items-center gap-2">
                                        <UserRound
                                            size={13}
                                            className="text-zinc-600"
                                        />

                                        <span className="text-xs text-zinc-500">
                                            {failure.deployedBy?.name ||
                                                "Unknown developer"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-14">
                    <div className="mb-3 rounded-full border border-emerald-400/10 bg-emerald-400/[0.07] p-3">
                        <XCircle
                            size={25}
                            className="text-emerald-400"
                        />
                    </div>

                    <p className="text-sm font-medium text-zinc-300">
                        No failed deployments
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        Great! No deployment failures in this date range.
                    </p>
                </div>
            )}

            {/* Footer */}
            {data.length > 0 && (
                <div className="border-t border-white/[0.06] px-5 py-3 sm:px-6">
                    <p className="text-xs text-zinc-500">
                        Showing latest {data.length} failures
                    </p>
                </div>
            )}
        </div>
    );
};

export default RecentFailures;