import {
    ShieldAlert,
    AlertCircle,
    Clock3,
    CheckCircle2,
    Activity,
} from "lucide-react";

const IncidentStats = ({
    incidents = [],
    total = 0,
    isLoading = false,
}) => {
    const stats = [
        {
            label: "Total Incidents",
            value: total,
            icon: ShieldAlert,
            color: "text-blue-400",
            bg: "bg-blue-400/[0.08]",
            border: "border-blue-400/10",
        },
        {
            label: "Open",
            value: incidents.filter(
                (incident) => incident.status === "open"
            ).length,
            icon: AlertCircle,
            color: "text-red-400",
            bg: "bg-red-400/[0.08]",
            border: "border-red-400/10",
        },
        {
            label: "Investigating",
            value: incidents.filter(
                (incident) => incident.status === "investigating"
            ).length,
            icon: Clock3,
            color: "text-yellow-400",
            bg: "bg-yellow-400/[0.08]",
            border: "border-yellow-400/10",
        },
        {
            label: "Resolved",
            value: incidents.filter(
                (incident) => incident.status === "resolved"
            ).length,
            icon: CheckCircle2,
            color: "text-emerald-400",
            bg: "bg-emerald-400/[0.08]",
            border: "border-emerald-400/10",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="group min-w-0 rounded-xl border border-white/[0.07] bg-[#11141a] p-4 transition duration-200 hover:border-white/[0.14] sm:p-5"
                    >
                        <div className="flex items-center justify-between gap-3">

                            <div className="min-w-0">
                                <p className="truncate text-xs font-medium text-zinc-500 sm:text-sm">
                                    {stat.label}
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                    {isLoading ? (
                                        <span className="inline-block h-8 w-12 animate-pulse rounded bg-white/[0.08]" />
                                    ) : (
                                        stat.value
                                    )}
                                </h3>
                            </div>

                            <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${stat.bg} ${stat.border}`}
                            >
                                <Icon
                                    size={21}
                                    className={stat.color}
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3">
                            <Activity
                                size={13}
                                className="text-zinc-600"
                            />

                            <span className="text-xs text-zinc-600">
                                Current incident statistics
                            </span>
                        </div>
                    </div>
                );
            })}

        </div>
    );
};

export default IncidentStats;