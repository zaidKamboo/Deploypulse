import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Cell,
} from "recharts";

import { ShieldAlert, AlertTriangle } from "lucide-react";

const SEVERITY_CONFIG = [
    {
        name: "Low",
        key: "low",
        color: "#34d399",
    },
    {
        name: "Medium",
        key: "medium",
        color: "#fbbf24",
    },
    {
        name: "High",
        key: "high",
        color: "#fb923c",
    },
    {
        name: "Critical",
        key: "critical",
        color: "#fb7185",
    },
];

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0];

    return (
        <div className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3 shadow-2xl shadow-black/40">
            <p className="text-xs text-zinc-500">
                {item.payload.name} Severity
            </p>

            <p className="mt-1 text-lg font-semibold text-white">
                {item.value} incidents
            </p>
        </div>
    );
};

const IncidentSeverityChart = ({ data = {} }) => {
    const chartData = SEVERITY_CONFIG.map((severity) => ({
        name: severity.name,
        value: Number(data?.[severity.key]) || 0,
        color: severity.color,
    }));

    const totalIncidents = chartData.reduce(
        (sum, item) => sum + item.value,
        0
    );

    const criticalIncidents = Number(data?.critical) || 0;

    return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-5 transition-colors hover:border-white/[0.12] sm:p-6">

            {/* Header */}
            <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="rounded-lg border border-orange-400/15 bg-orange-400/[0.08] p-2">
                            <ShieldAlert
                                size={17}
                                className="text-orange-400"
                            />
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            Incident Severity
                        </h3>
                    </div>

                    <p className="text-sm text-zinc-500">
                        Incidents grouped by severity level
                    </p>
                </div>

                {criticalIncidents > 0 && (
                    <div className="flex items-center gap-1.5 rounded-lg border border-rose-400/20 bg-rose-400/[0.08] px-2.5 py-1.5">
                        <AlertTriangle
                            size={13}
                            className="text-rose-400"
                        />

                        <span className="text-xs font-medium text-rose-400">
                            {criticalIncidents} Critical
                        </span>
                    </div>
                )}
            </div>

            {totalIncidents > 0 ? (
                <>
                    {/* Summary */}
                    <div className="mb-5">
                        <p className="text-xs text-zinc-500">
                            Total Incidents
                        </p>

                        <p className="mt-1 text-2xl font-bold text-white">
                            {totalIncidents.toLocaleString("en-IN")}
                        </p>
                    </div>

                    {/* Chart */}
                    <div className="h-[230px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={chartData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -20,
                                    bottom: 5,
                                }}
                                barCategoryGap="35%"
                            >
                                <CartesianGrid
                                    stroke="rgba(255,255,255,0.06)"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fill: "#71717a",
                                        fontSize: 11,
                                    }}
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
                                    dataKey="value"
                                    radius={[6, 6, 0, 0]}
                                >
                                    {chartData.map((item) => (
                                        <Cell
                                            key={item.name}
                                            fill={item.color}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Severity Summary */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                        {chartData.map((item) => (
                            <div
                                key={item.name}
                                className="rounded-xl border border-white/[0.06] bg-[#111113] p-3 transition-colors hover:border-white/[0.1]"
                            >
                                <div className="mb-2 flex items-center gap-2">
                                    <span
                                        className="h-2 w-2 rounded-full"
                                        style={{
                                            backgroundColor: item.color,
                                        }}
                                    />

                                    <span className="text-xs text-zinc-500">
                                        {item.name}
                                    </span>
                                </div>

                                <p className="text-lg font-semibold text-white">
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="flex h-[280px] flex-col items-center justify-center">
                    <ShieldAlert
                        size={32}
                        className="mb-3 text-zinc-700"
                    />

                    <p className="text-sm font-medium text-zinc-400">
                        No severity data available
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        Incident severity distribution will appear here.
                    </p>
                </div>
            )}
        </div>
    );
};

export default IncidentSeverityChart;