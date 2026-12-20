import {
    Activity,
    CheckCircle2,
    AlertTriangle,
    Rocket,
    TrendingDown,
} from "lucide-react";

const colorStyles = {
    blue: {
        icon: "bg-white/[0.05] text-zinc-300 border-white/[0.08]",
        value: "text-white",
    },
    emerald: {
        icon: "bg-emerald-400/[0.08] text-emerald-400 border-emerald-400/20",
        value: "text-emerald-400",
    },
    amber: {
        icon: "bg-amber-400/[0.08] text-amber-400 border-amber-400/20",
        value: "text-white",
    },
    rose: {
        icon: "bg-rose-400/[0.08] text-rose-400 border-rose-400/20",
        value: "text-rose-400",
    },
};

const StatCard = ({
    title,
    value,
    description,
    icon: Icon,
    color = "blue",
    suffix = "",
}) => {
    const styles = colorStyles[color] || colorStyles.blue;

    return (
        <div className="group rounded-2xl border border-white/[0.08] bg-[#11141a] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400/20 hover:bg-[#0d0d0f]">

            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-500">
                        {title}
                    </p>

                    <h3 className={`mt-3 text-2xl font-bold tracking-tight sm:text-3xl ${styles.value}`}>
                        {value}
                        {suffix}
                    </h3>
                </div>

                <div className={`shrink-0 rounded-xl border p-3 ${styles.icon}`}>
                    <Icon size={20} />
                </div>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/[0.05] pt-3">
                <Activity size={13} className="shrink-0 text-zinc-600" />

                <span className="text-xs text-zinc-500">
                    {description}
                </span>
            </div>

        </div>
    );
};

const AnalyticsStatCards = ({ overview = {} }) => {
    const stats = [
        {
            title: "Total Deployments",
            value: overview.totalDeployments ?? 0,
            description: "Deployments in selected period",
            icon: Rocket,
            color: "blue",
        },
        {
            title: "Success Rate",
            value: overview.successRate ?? 0,
            suffix: "%",
            description: "Successful deployment percentage",
            icon: CheckCircle2,
            color: "emerald",
        },
        {
            title: "Active Incidents",
            value: overview.activeIncidents ?? 0,
            description: "Incidents requiring attention",
            icon: AlertTriangle,
            color: "amber",
        },
        {
            title: "Failed Deployments",
            value: overview.failedDeployments ?? 0,
            description: "Failed deployments in this period",
            icon: TrendingDown,
            color: "rose",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
                <StatCard key={stat.title} {...stat} />
            ))}
        </div>
    );
};

export default AnalyticsStatCards;