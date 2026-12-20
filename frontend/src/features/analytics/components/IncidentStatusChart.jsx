import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
} from "recharts";

import { ShieldAlert, Activity } from "lucide-react";

const STATUS_CONFIG = [
    {
        name: "Open",
        key: "open",
        color: "#fb7185",
    },
    {
        name: "Investigating",
        key: "investigating",
        color: "#fbbf24",
    },
    {
        name: "Resolved",
        key: "resolved",
        color: "#34d399",
    },
];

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

const IncidentStatusChart = ({ data = {} }) => {
    const statusData = STATUS_CONFIG.map((status) => ({
        name: status.name,
        value: Number(data?.[status.key]) || 0,
        color: status.color,
    }));

    const totalIncidents = statusData.reduce(
        (sum, item) => sum + item.value,
        0
    );

    const chartData = statusData.filter(
        (item) => item.value > 0
    );

    return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-5 transition-colors hover:border-white/[0.12] sm:p-6">

            {/* Header */}
            <div className="mb-5">
                <div className="mb-2 flex items-center gap-2">
                    <div className="rounded-lg border border-rose-400/15 bg-rose-400/[0.08] p-2">
                        <ShieldAlert
                            size={17}
                            className="text-rose-400"
                        />
                    </div>

                    <h3 className="text-base font-semibold text-white">
                        Incident Status
                    </h3>
                </div>

                <p className="text-sm text-zinc-500">
                    Current incident resolution overview
                </p>
            </div>

            {totalIncidents > 0 ? (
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
                                            fill={item.color}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-3xl font-bold text-white">
                                {totalIncidents}
                            </p>

                            <p className="mt-1 text-xs text-zinc-500">
                                Total Incidents
                            </p>
                        </div>
                    </div>

                    {/* Status Breakdown */}
                    <div className="mt-4 space-y-3">
                        {statusData.map((item) => {
                            const percentage = (
                                (item.value / totalIncidents) * 100
                            ).toFixed(1);

                            return (
                                <div
                                    key={item.name}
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
                                            {item.name}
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
                </>
            ) : (
                <div className="flex h-[280px] flex-col items-center justify-center">
                    <Activity
                        size={32}
                        className="mb-3 text-zinc-700"
                    />

                    <p className="text-sm font-medium text-zinc-400">
                        No incidents available
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        Incident status distribution will appear here.
                    </p>
                </div>
            )}
        </div>
    );
};

export default IncidentStatusChart;