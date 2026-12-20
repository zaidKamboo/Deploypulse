import {
    Activity,
    CheckCircle2,
    XCircle,
    Clock,
} from "lucide-react";

const statsConfig = [
    {
        key: "total",
        label: "Total Deployments",
        icon: Activity,
        iconClass: "bg-blue-500/10 text-blue-400",
    },
    {
        key: "success",
        label: "Successful",
        icon: CheckCircle2,
        iconClass: "bg-emerald-500/10 text-emerald-400",
    },
    {
        key: "failed",
        label: "Failed",
        icon: XCircle,
        iconClass: "bg-red-500/10 text-red-400",
    },
    {
        key: "pending",
        label: "Pending",
        icon: Clock,
        iconClass: "bg-amber-500/10 text-amber-400",
    },
];

const DeploymentStats = ({ deployments = [], isLoading = false, total }) => {
    const stats = {
        total: total ?? deployments.length,
        success: deployments.filter(
            (deployment) => deployment.status === "success"
        ).length,
        failed: deployments.filter(
            (deployment) => deployment.status === "failed"
        ).length,
        pending: deployments.filter(
            (deployment) => deployment.status === "pending"
        ).length,
    };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statsConfig.map(({ key, label, icon: Icon, iconClass }) => (
                <div
                    key={key}
                    className="rounded-xl border border-white/10 bg-[#11141a] p-5 transition-colors hover:border-white/20"
                >
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-400">{label}</p>

                        <div className={`rounded-lg p-2 ${iconClass}`}>
                            <Icon size={19} />
                        </div>
                    </div>

                    <p className="mt-4 text-2xl font-semibold text-white">
                        {isLoading ? (
                            <span className="inline-block h-8 w-16 animate-pulse rounded bg-white/10" />
                        ) : (
                            stats[key].toLocaleString()
                        )}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default DeploymentStats;