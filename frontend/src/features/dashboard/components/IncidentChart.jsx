import { useMemo } from "react";
import {
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import {
    AlertCircle,
    CheckCircle2,
    ShieldAlert,
} from "lucide-react";

const COLORS = {
    Resolved: "#34d399",
    Active: "#fbbf24",
};

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0];

    return (
        <div className="rounded-lg border border-white/10 bg-[#181c24] px-4 py-3 shadow-xl">
            <p className="text-xs text-zinc-400">{item.name}</p>

            <p className="mt-1 text-lg font-semibold text-white">
                {Number(item.value).toLocaleString("en-IN")}
            </p>
        </div>
    );
};

const IncidentChart = ({ stats = {} }) => {
    const data = useMemo(() => {
        return [
            {
                name: "Resolved",
                value: Number(stats.resolvedIncidents || 0),
            },
            {
                name: "Active",
                value: Number(stats.activeIncidents || 0),
            },
        ];
    }, [stats.activeIncidents, stats.resolvedIncidents]);

    const total = data.reduce((sum, item) => sum + item.value, 0);

    const active = data.find((item) => item.name === "Active")?.value || 0;
    const resolved =
        data.find((item) => item.name === "Resolved")?.value || 0;

    const resolutionRate =
        total > 0 ? ((resolved / total) * 100).toFixed(1) : "0.0";

    return (
        <div className="h-full rounded-xl border border-white/[0.07] bg-[#11141a] p-5">
            {/* Header */}
            <div>
                <div className="flex items-center gap-2">
                    <ShieldAlert size={16} className="text-yellow-400" />

                    <h3 className="text-sm font-semibold text-white">
                        Incident Overview
                    </h3>
                </div>

                <p className="mt-1 text-xs text-zinc-500">
                    Current incident distribution
                </p>
            </div>

            {/* Chart */}
            <div className="relative mt-4 h-[230px]">
                {total === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center">
                        <CheckCircle2
                            size={32}
                            className="mb-3 text-emerald-400"
                        />

                        <p className="text-sm font-medium text-zinc-300">
                            No incidents recorded
                        </p>

                        <p className="mt-1 text-xs text-zinc-600">
                            Your workspace is incident-free.
                        </p>
                    </div>
                ) : (
                    <>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={67}
                                    outerRadius={94}
                                    paddingAngle={total > 1 ? 3 : 0}
                                    stroke="none"
                                    cornerRadius={5}
                                >
                                    {data.map((entry) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[entry.name]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-3xl font-semibold tracking-tight text-white">
                                {total.toLocaleString("en-IN")}
                            </p>

                            <p className="mt-1 text-xs text-zinc-500">
                                Total incidents
                            </p>
                        </div>
                    </>
                )}
            </div>

            {/* Summary */}
            <div className="mt-4 space-y-4 border-t border-white/[0.07] pt-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <CheckCircle2
                            size={15}
                            className="text-emerald-400"
                        />

                        <span className="text-xs text-zinc-400">
                            Resolved
                        </span>
                    </div>

                    <span className="text-sm font-semibold text-white">
                        {resolved.toLocaleString("en-IN")}
                    </span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <AlertCircle
                            size={15}
                            className="text-yellow-400"
                        />

                        <span className="text-xs text-zinc-400">
                            Active
                        </span>
                    </div>

                    <span className="text-sm font-semibold text-white">
                        {active.toLocaleString("en-IN")}
                    </span>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.07] pt-3">
                    <span className="text-xs text-zinc-500">
                        Resolution rate
                    </span>

                    <span className="text-sm font-semibold text-emerald-400">
                        {resolutionRate}%
                    </span>
                </div>
            </div>
        </div>
    );
};

export default IncidentChart;