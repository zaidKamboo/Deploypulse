import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
} from "recharts";

import { CheckCircle2, Activity } from "lucide-react";

const COLORS = {
    Successful: "#34d399",
    Failed: "#fb7185",
    Pending: "#fbbf24",
};

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0];

    return (
        <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3 shadow-2xl shadow-black/40">
            <p className="text-xs text-zinc-500">
                {item.name}
            </p>

            <p className="mt-1 text-lg font-semibold text-white">
                {item.value}
            </p>
        </div>
    );
};

const DeploymentSuccessChart = ({ overview = {} }) => {
    const successful = Number(overview.successfulDeployments) || 0;
    const failed = Number(overview.failedDeployments) || 0;
    const pending = Number(overview.pendingDeployments) || 0;

    const total = Number(overview.totalDeployments) || 0;
    const successRate = Number(overview.successRate) || 0;

    const chartData = [
        { name: "Successful", value: successful },
        { name: "Failed", value: failed },
        { name: "Pending", value: pending },
    ].filter((item) => item.value > 0);

    const statusSummary = [
        {
            label: "Successful",
            value: successful,
            color: COLORS.Successful,
        },
        {
            label: "Failed",
            value: failed,
            color: COLORS.Failed,
        },
        {
            label: "Pending",
            value: pending,
            color: COLORS.Pending,
        },
    ];

    return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-5 transition-colors hover:border-white/[0.12] sm:p-6">

            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.08] p-2">
                            <Activity
                                size={17}
                                className="text-emerald-400"
                            />
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            Deployment Success Rate
                        </h3>
                    </div>

                    <p className="text-sm text-zinc-500">
                        Overall deployment health
                    </p>
                </div>
            </div>

            {total > 0 ? (
                <>
                    {/* Donut Chart */}
                    <div className="relative h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={68}
                                    outerRadius={88}
                                    paddingAngle={4}
                                    stroke="none"
                                >
                                    {chartData.map((item) => (
                                        <Cell
                                            key={item.name}
                                            fill={COLORS[item.name]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-3xl font-bold text-white">
                                {successRate}%
                            </p>

                            <p className="mt-1 text-xs text-zinc-500">
                                Success Rate
                            </p>
                        </div>
                    </div>

                    {/* Status Summary */}
                    <div className="mt-4 space-y-3">
                        {statusSummary.map((item) => {
                            const percentage = (
                                (item.value / total) * 100
                            ).toFixed(1);

                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="h-2.5 w-2.5 rounded-full"
                                            style={{
                                                backgroundColor: item.color,
                                            }}
                                        />

                                        <span className="text-sm text-zinc-400">
                                            {item.label}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-white">
                                            {item.value}
                                        </span>

                                        <span className="w-12 text-right text-xs text-zinc-500">
                                            {percentage}%
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                        <span className="text-sm text-zinc-500">
                            Total Deployments
                        </span>

                        <span className="text-sm font-semibold text-white">
                            {total.toLocaleString("en-IN")}
                        </span>
                    </div>
                </>
            ) : (
                <div className="flex h-[280px] flex-col items-center justify-center">
                    <CheckCircle2
                        size={32}
                        className="mb-3 text-zinc-700"
                    />

                    <p className="text-sm font-medium text-zinc-400">
                        No deployment data available
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        Your deployment health will appear here.
                    </p>
                </div>
            )}
        </div>
    );
};

export default DeploymentSuccessChart;