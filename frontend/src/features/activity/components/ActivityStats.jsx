import {
    Activity,
    CalendarDays,
    FolderKanban,
} from "lucide-react";

import { useActivityStats } from "../hooks/useActivities";

const formatNumber = (value = 0) =>
    new Intl.NumberFormat("en-IN").format(value);

const ActivityStats = () => {
    const {
        data,
        isLoading,
        isError,
        refetch,
    } = useActivityStats();

    const stats = [
        {
            label: "Total Activities",
            value: data?.totalActivities ?? 0,
            description: "Across all activity records",
            icon: Activity,
            iconColor: "text-emerald-400",
            iconBg: "bg-emerald-400/10",
            border: "border-emerald-400/10",
        },
        {
            label: "Today's Activities",
            value: data?.todayActivities ?? 0,
            description: "Activities recorded today",
            icon: CalendarDays,
            iconColor: "text-blue-400",
            iconBg: "bg-blue-400/10",
            border: "border-blue-400/10",
        },
        {
            label: "Projects Involved",
            value: data?.projectsInvolved ?? 0,
            description: "Unique projects with activity",
            icon: FolderKanban,
            iconColor: "text-purple-400",
            iconBg: "bg-purple-400/10",
            border: "border-purple-400/10",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="min-w-0 rounded-xl border border-white/[0.07] bg-[#11141a] p-4 transition duration-200 hover:border-white/[0.14] sm:p-5"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-zinc-400">
                                    {stat.label}
                                </p>
                            </div>

                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${stat.iconBg} ${stat.border}`}
                            >
                                <Icon
                                    size={19}
                                    className={stat.iconColor}
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            {isLoading ? (
                                <div className="h-8 w-20 animate-pulse rounded-md bg-white/[0.06]" />
                            ) : isError ? (
                                <button
                                    type="button"
                                    onClick={() => refetch()}
                                    className="text-sm font-medium text-red-400 transition hover:text-red-300"
                                >
                                    Failed to load · Retry
                                </button>
                            ) : (
                                <h3 className="text-2xl font-bold tracking-tight text-white">
                                    {formatNumber(stat.value)}
                                </h3>
                            )}

                            <p className="mt-2 text-xs text-zinc-600">
                                {stat.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ActivityStats;