import { useMemo, useState } from "react";

import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import {
    Activity,
    CheckCircle2,
    Clock3,
    XCircle,
} from "lucide-react";

const FILTERS = [
    { label: "7D", value: 7 },
    { label: "30D", value: 30 },
    { label: "90D", value: 90 },
];

// --------------------------------------------------
// Date helpers
// --------------------------------------------------

const getDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const formatFullDate = (date) => {
    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

// --------------------------------------------------
// Custom tooltip
// --------------------------------------------------

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const data = payload[0]?.payload;

    if (!data) return null;

    const total =
        data.successful +
        data.failed +
        data.pending;

    return (
        <div className="min-w-[190px] rounded-xl border border-white/10 bg-[#181c24] p-4 shadow-2xl">

            <p className="mb-3 border-b border-white/10 pb-2 text-xs font-semibold text-white">
                {data.fullDate}
            </p>

            <div className="space-y-3">

                <div className="flex items-center justify-between gap-6">
                    <span className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        Successful
                    </span>

                    <span className="text-sm font-semibold text-emerald-400">
                        {data.successful}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-6">
                    <span className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="h-2 w-2 rounded-full bg-red-400" />
                        Failed
                    </span>

                    <span className="text-sm font-semibold text-red-400">
                        {data.failed}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-6">
                    <span className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="h-2 w-2 rounded-full bg-yellow-400" />
                        Pending
                    </span>

                    <span className="text-sm font-semibold text-yellow-400">
                        {data.pending}
                    </span>
                </div>

            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xs font-medium text-zinc-400">
                    Total Deployments
                </span>

                <span className="text-sm font-bold text-white">
                    {total}
                </span>
            </div>
        </div>
    );
};

// --------------------------------------------------
// Summary card
// --------------------------------------------------

const SummaryCard = ({ icon: Icon, label, value, color }) => (
    <div className="flex items-center gap-3">
        <div className={`rounded-lg bg-white/[0.04] p-2 ${color}`}>
            <Icon size={17} />
        </div>

        <div>
            <p className="text-[11px] text-zinc-500">
                {label}
            </p>

            <p className="mt-0.5 text-lg font-semibold text-white">
                {value.toLocaleString("en-IN")}
            </p>
        </div>
    </div>
);

// --------------------------------------------------
// Main deployment chart
// --------------------------------------------------

const DeploymentChart = ({ deployments = [] }) => {
    const [range, setRange] = useState(7);

    // --------------------------------------------------
    // Generate date-wise chart data
    // --------------------------------------------------

    const chartData = useMemo(() => {
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const days = [];

        for (let i = range - 1; i >= 0; i--) {
            const date = new Date(today);

            date.setDate(date.getDate() - i);

            const dateKey = getDateKey(date);

            days.push({
                dateKey,

                label: date.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: range === 7 ? undefined : "short",
                }),

                fullDate: formatFullDate(date),

                successful: 0,
                failed: 0,
                pending: 0,
            });
        }

        // Map deployment records to dates

        deployments.forEach((deployment) => {
            const rawDate =
                deployment.deployedAt || deployment.createdAt;

            if (!rawDate) return;

            const deploymentDate = new Date(rawDate);

            if (Number.isNaN(deploymentDate.getTime())) {
                return;
            }

            const deploymentDateKey = getDateKey(deploymentDate);

            const matchingDay = days.find(
                (day) => day.dateKey === deploymentDateKey
            );

            if (!matchingDay) return;

            const status = deployment.status?.toLowerCase();

            switch (status) {
                case "success":
                    matchingDay.successful += 1;
                    break;

                case "failed":
                    matchingDay.failed += 1;
                    break;

                case "pending":
                    matchingDay.pending += 1;
                    break;

                default:
                    break;
            }
        });

        return days;
    }, [deployments, range]);

    // --------------------------------------------------
    // Calculate totals
    // --------------------------------------------------

    const totals = useMemo(() => {
        return chartData.reduce(
            (acc, day) => ({
                successful: acc.successful + day.successful,
                failed: acc.failed + day.failed,
                pending: acc.pending + day.pending,
            }),
            {
                successful: 0,
                failed: 0,
                pending: 0,
            }
        );
    }, [chartData]);

    const totalDeployments =
        totals.successful +
        totals.failed +
        totals.pending;

    const successRate =
        totalDeployments > 0
            ? (
                (totals.successful / totalDeployments) *
                100
            ).toFixed(1)
            : "0.0";

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5">

            {/* Header */}

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <div className="flex items-center gap-2">
                        <Activity
                            size={16}
                            className="text-emerald-400"
                        />

                        <h3 className="text-sm font-semibold text-white">
                            Deployment Activity
                        </h3>
                    </div>

                    <p className="mt-1 text-xs text-zinc-500">
                        Deployment performance over time
                    </p>
                </div>

                {/* Date filters */}

                <div className="flex items-center gap-1 rounded-lg border border-white/[0.07] bg-white/[0.02] p-1">

                    {FILTERS.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setRange(filter.value)}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${range === filter.value
                                ? "bg-emerald-400 text-black"
                                : "text-zinc-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}

                </div>
            </div>

            {/* Summary cards */}

            <div className="my-6 grid grid-cols-2 gap-4 border-b border-white/[0.07] pb-5 sm:grid-cols-4">

                <SummaryCard
                    icon={Activity}
                    label="Total"
                    value={totalDeployments}
                    color="text-blue-400"
                />

                <SummaryCard
                    icon={CheckCircle2}
                    label="Successful"
                    value={totals.successful}
                    color="text-emerald-400"
                />

                <SummaryCard
                    icon={XCircle}
                    label="Failed"
                    value={totals.failed}
                    color="text-red-400"
                />

                <SummaryCard
                    icon={Clock3}
                    label="Pending"
                    value={totals.pending}
                    color="text-yellow-400"
                />

            </div>

            {/* Success rate */}

            <div className="mb-3 flex items-center justify-between">
                <p className="text-xs text-zinc-500">
                    Success rate
                </p>

                <p className="text-sm font-semibold text-emerald-400">
                    {successRate}%
                </p>
            </div>

            {/* Chart */}

            {totalDeployments === 0 ? (

                <div className="flex h-[280px] flex-col items-center justify-center">

                    <Activity
                        size={30}
                        className="mb-3 text-zinc-600"
                    />

                    <p className="text-sm font-medium text-zinc-400">
                        No deployment activity
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        No records found in the selected date range.
                    </p>

                </div>

            ) : (

                <div className="h-[280px] w-full">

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
                                    id="deploymentSuccess"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#34d399"
                                        stopOpacity={0.25}
                                    />

                                    <stop
                                        offset="95%"
                                        stopColor="#34d399"
                                        stopOpacity={0}
                                    />
                                </linearGradient>

                                <linearGradient
                                    id="deploymentFailed"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#f87171"
                                        stopOpacity={0.2}
                                    />

                                    <stop
                                        offset="95%"
                                        stopColor="#f87171"
                                        stopOpacity={0}
                                    />
                                </linearGradient>

                                <linearGradient
                                    id="deploymentPending"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#facc15"
                                        stopOpacity={0.2}
                                    />

                                    <stop
                                        offset="95%"
                                        stopColor="#facc15"
                                        stopOpacity={0}
                                    />
                                </linearGradient>

                            </defs>

                            <CartesianGrid
                                stroke="#ffffff0d"
                                vertical={false}
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="label"
                                interval={
                                    range === 90
                                        ? 6
                                        : range === 30
                                            ? 2
                                            : 0
                                }
                                tick={{
                                    fill: "#71717a",
                                    fontSize: 11,
                                }}
                                axisLine={false}
                                tickLine={false}
                                dy={10}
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
                                    stroke: "#ffffff30",
                                    strokeWidth: 1,
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="successful"
                                name="Successful"
                                stroke="#34d399"
                                strokeWidth={2}
                                fill="url(#deploymentSuccess)"
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    stroke: "#11141a",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="failed"
                                name="Failed"
                                stroke="#f87171"
                                strokeWidth={2}
                                fill="url(#deploymentFailed)"
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    stroke: "#11141a",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="pending"
                                name="Pending"
                                stroke="#facc15"
                                strokeWidth={2}
                                fill="url(#deploymentPending)"
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    stroke: "#11141a",
                                }}
                            />

                        </AreaChart>

                    </ResponsiveContainer>

                </div>

            )}

            {/* Footer */}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4">

                <p className="text-[11px] text-zinc-500">
                    Showing deployments from the selected period
                </p>

                <p className="text-[11px] text-zinc-500">
                    {deployments.length} records fetched
                </p>

            </div>

        </div>
    );
};

export default DeploymentChart;