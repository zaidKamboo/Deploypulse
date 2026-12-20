import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import { Layers3, Server } from "lucide-react";

const COLORS = {
    successful: "#34d399",
    failed: "#fb7185",
    pending: "#fbbf24",
};

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    const total = payload.reduce(
        (sum, item) => sum + (Number(item.value) || 0),
        0
    );

    return (
        <div className="min-w-44 rounded-xl border border-white/[0.08] bg-[#111113] p-4 shadow-2xl shadow-black/40">
            <p className="mb-3 text-sm font-semibold capitalize text-white">
                {label}
            </p>

            <div className="space-y-2">
                {payload.map((item) => (
                    <div
                        key={item.dataKey}
                        className="flex items-center justify-between gap-5"
                    >
                        <div className="flex items-center gap-2">
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />

                            <span className="text-xs capitalize text-zinc-400">
                                {item.name}
                            </span>
                        </div>

                        <span className="text-xs font-semibold text-white">
                            {item.value ?? 0}
                        </span>
                    </div>
                ))}
            </div>

            <div className="mt-3 flex justify-between border-t border-white/[0.08] pt-3">
                <span className="text-xs text-zinc-500">Total</span>

                <span className="text-xs font-semibold text-white">
                    {total}
                </span>
            </div>
        </div>
    );
};

const EnvironmentChart = ({ data = [] }) => {
    const chartData = Array.isArray(data)
        ? data.map((item) => ({
            environment: item.environment || "Unknown",
            Successful: Number(item.successful) || 0,
            Failed: Number(item.failed) || 0,
            Pending: Number(item.pending) || 0,
            total: Number(item.total) || 0,
        }))
        : [];

    const totalDeployments = chartData.reduce(
        (sum, item) => sum + item.total,
        0
    );

    const environments = chartData.length;

    return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-5 transition-colors hover:border-white/[0.12] sm:p-6">

            {/* Header */}
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="rounded-lg border border-emerald-400/15 bg-emerald-400/[0.08] p-2">
                            <Layers3
                                size={17}
                                className="text-emerald-400"
                            />
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            Environment Analytics
                        </h3>
                    </div>

                    <p className="text-sm text-zinc-500">
                        Deployment distribution across environments
                    </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-3 py-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Server size={13} />
                        Environments
                    </div>

                    <p className="mt-1 text-lg font-semibold text-white">
                        {environments}
                    </p>
                </div>
            </div>

            {/* Summary */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-zinc-500">
                        Total Deployments
                    </p>

                    <p className="mt-1 text-2xl font-bold text-white">
                        {totalDeployments.toLocaleString("en-IN")}
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    {Object.entries(COLORS).map(([key, color]) => (
                        <div key={key} className="flex items-center gap-1.5">
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: color }}
                            />

                            <span className="text-xs capitalize text-zinc-500">
                                {key}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chart */}
            {chartData.length > 0 ? (
                <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={chartData}
                            margin={{
                                top: 10,
                                right: 5,
                                left: -20,
                                bottom: 5,
                            }}
                            barGap={8}
                            barCategoryGap="30%"
                        >
                            <CartesianGrid
                                stroke="rgba(255,255,255,0.06)"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="environment"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#71717a",
                                    fontSize: 12,
                                }}
                                tickFormatter={(value) =>
                                    value.charAt(0).toUpperCase() +
                                    value.slice(1)
                                }
                            />

                            <YAxis
                                allowDecimals={false}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#71717a",
                                    fontSize: 11,
                                }}
                            />

                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{
                                    fill: "rgba(255,255,255,0.03)",
                                }}
                            />

                            <Bar
                                dataKey="Successful"
                                name="Successful"
                                stackId="deployments"
                                fill={COLORS.successful}
                            />

                            <Bar
                                dataKey="Failed"
                                name="Failed"
                                stackId="deployments"
                                fill={COLORS.failed}
                            />

                            <Bar
                                dataKey="Pending"
                                name="Pending"
                                stackId="deployments"
                                fill={COLORS.pending}
                                radius={[5, 5, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="flex h-[280px] flex-col items-center justify-center">
                    <Layers3 size={32} className="mb-3 text-zinc-700" />

                    <p className="text-sm font-medium text-zinc-400">
                        No environment data available
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        Deployments will appear here once created.
                    </p>
                </div>
            )}
        </div>
    );
};

export default EnvironmentChart;