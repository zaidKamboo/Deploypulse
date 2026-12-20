import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import { TrendingUp } from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-3 shadow-2xl shadow-black/40">
            <p className="mb-2 text-xs font-medium text-zinc-500">
                {label}
            </p>

            {payload.map((item) => (
                <div
                    key={item.dataKey}
                    className="flex items-center justify-between gap-6 py-1"
                >
                    <span className="flex items-center gap-2 text-xs text-zinc-400">
                        <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                    </span>

                    <span className="text-xs font-semibold text-white">
                        {item.value ?? 0}
                    </span>
                </div>
            ))}
        </div>
    );
};

const DeploymentTrendChart = ({ data = [] }) => {
    const chartData = Array.isArray(data)
        ? data.map((item) => ({
            ...item,
            success: Number(item.success) || 0,
            failed: Number(item.failed) || 0,
            pending: Number(item.pending) || 0,
            total: Number(item.total) || 0,
            displayDate: item.date
                ? new Date(`${item.date}T00:00:00`).toLocaleDateString(
                    "en-IN",
                    { day: "numeric", month: "short" }
                )
                : "N/A",
        }))
        : [];

    const totalDeployments = chartData.reduce(
        (total, item) => total + item.total,
        0
    );

    return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-5 transition-colors hover:border-white/[0.12]">

            {/* Header */}
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                        <TrendingUp
                            size={18}
                            className="text-emerald-400"
                        />

                        <h3 className="font-semibold text-white">
                            Deployment Trends
                        </h3>
                    </div>

                    <p className="mt-1 text-xs text-zinc-500">
                        Daily deployment activity over time
                    </p>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-[#111113] px-3 py-2">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        Total deployments
                    </p>

                    <p className="mt-1 text-lg font-bold text-white">
                        {totalDeployments}
                    </p>
                </div>
            </div>

            {/* Chart */}
            <div className="h-[280px] w-full">
                {chartData.length === 0 ? (
                    <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                        No deployment trend data available
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartData}
                            margin={{
                                top: 10,
                                right: 8,
                                left: -20,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient
                                    id="successGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#34d399"
                                        stopOpacity={0.3}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#34d399"
                                        stopOpacity={0}
                                    />
                                </linearGradient>

                                <linearGradient
                                    id="failedGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#fb7185"
                                        stopOpacity={0.25}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#fb7185"
                                        stopOpacity={0}
                                    />
                                </linearGradient>

                                <linearGradient
                                    id="pendingGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#fbbf24"
                                        stopOpacity={0.2}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#fbbf24"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                stroke="rgba(255,255,255,0.06)"
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="displayDate"
                                tick={{
                                    fill: "#71717a",
                                    fontSize: 11,
                                }}
                                axisLine={false}
                                tickLine={false}
                                minTickGap={20}
                            />

                            <YAxis
                                allowDecimals={false}
                                tick={{
                                    fill: "#71717a",
                                    fontSize: 11,
                                }}
                                axisLine={false}
                                tickLine={false}
                            />

                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{
                                    stroke: "#52525b",
                                    strokeDasharray: "4 4",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="success"
                                name="Successful"
                                stroke="#34d399"
                                strokeWidth={2}
                                fill="url(#successGradient)"
                                activeDot={{ r: 5 }}
                            />

                            <Area
                                type="monotone"
                                dataKey="failed"
                                name="Failed"
                                stroke="#fb7185"
                                strokeWidth={2}
                                fill="url(#failedGradient)"
                                activeDot={{ r: 5 }}
                            />

                            <Area
                                type="monotone"
                                dataKey="pending"
                                name="Pending"
                                stroke="#fbbf24"
                                strokeWidth={2}
                                fill="url(#pendingGradient)"
                                activeDot={{ r: 5 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                )}
            </div>

            {/* Legend */}
            <div className="mt-5 flex flex-wrap gap-5 border-t border-white/[0.06] pt-4">
                {[
                    {
                        label: "Successful",
                        color: "bg-emerald-400",
                    },
                    {
                        label: "Failed",
                        color: "bg-rose-400",
                    },
                    {
                        label: "Pending",
                        color: "bg-amber-400",
                    },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="flex items-center gap-2"
                    >
                        <span
                            className={`h-2 w-2 rounded-full ${item.color}`}
                        />

                        <span className="text-xs text-zinc-500">
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DeploymentTrendChart;