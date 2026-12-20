import { useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";

import { useAnalytics } from "../hooks/useAnalytics";

import AnalyticsHeader from "../components/AnalyticsHeader";
import AnalyticsDateFilter from "../components/AnalyticsDateFilter";
import AnalyticsStatCards from "../components/AnalyticsStatsCard";
import DeploymentTrendChart from "../components/DeploymentTrendChart";
import EnvironmentChart from "../components/EnvironmentChart";
import DeploymentSuccessChart from "../components/DeploymentSuccessChart";
import IncidentStatusChart from "../components/IncidentStatusChart";
import IncidentSeverityChart from "../components/IncidentSeverityChart";
import ProjectPerformanceTable from "../components/ProjectPerformanceTable";
import RecentFailures from "../components/RecentFailures";
import AnalyticsSkeleton from "../components/AnalyticsSkeleton";
import AnalyticsEmptyState from "../components/AnalyticsEmptyState";

const Analytics = () => {
    const [filters, setFilters] = useState({
        range: "30d",
        startDate: "",
        endDate: "",
    });

    const {
        overview,
        deploymentTrends,
        environmentStats,
        incidentStats,
        projectPerformance,
        recentFailures,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useAnalytics(filters);

    // Date filter handlers
    const handleRangeChange = useCallback((range) => {
        setFilters({
            range,
            startDate: "",
            endDate: "",
        });
    }, []);

    const handleCustomRange = useCallback((startDate, endDate) => {
        setFilters({
            range: "",
            startDate,
            endDate,
        });
    }, []);

    // Check whether any analytics data exists
    const hasAnalyticsData =
        (overview?.totalDeployments || 0) > 0 ||
        (overview?.totalIncidents || 0) > 0 ||
        deploymentTrends.length > 0 ||
        environmentStats.length > 0 ||
        projectPerformance.length > 0;

    return (
        <div className="min-h-full space-y-7 pb-8">

            {/* Page Header */}
            <AnalyticsHeader />

            {/* Date Filter & Refresh */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <AnalyticsDateFilter
                    range={filters.range}
                    startDate={filters.startDate}
                    endDate={filters.endDate}
                    onRangeChange={handleRangeChange}
                    onCustomRange={handleCustomRange}
                />

                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.06] hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <RefreshCw
                        size={14}
                        className={isFetching ? "animate-spin" : ""}
                    />

                    {isFetching ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {/* Initial Loading */}
            {isLoading && <AnalyticsSkeleton />}

            {/* Error State */}
            {isError && !isLoading && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/[0.04] p-6">
                    <h3 className="text-sm font-semibold text-red-400">
                        Unable to load analytics
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {error?.response?.data?.message ||
                            error?.message ||
                            "Something went wrong while fetching analytics."}
                    </p>

                    <button
                        type="button"
                        onClick={() => refetch()}
                        disabled={isFetching}
                        className="mt-4 rounded-lg bg-red-500/10 px-4 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                    >
                        {isFetching ? "Retrying..." : "Try Again"}
                    </button>
                </div>
            )}

            {/* Analytics Dashboard */}
            {!isLoading && !isError && (
                <>
                    {!hasAnalyticsData ? (
                        <AnalyticsEmptyState
                            hasProjects={projectPerformance.length > 0}
                        />
                    ) : (
                        <div className="space-y-6">

                            {/* Overview Statistics */}
                            <section>
                                <AnalyticsStatCards overview={overview} />
                            </section>

                            {/* Deployment Trends & Environments */}
                            <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

                                <div className="min-w-0 xl:col-span-2">
                                    <DeploymentTrendChart
                                        data={deploymentTrends}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <EnvironmentChart
                                        data={environmentStats}
                                    />
                                </div>

                            </section>

                            {/* Deployment Success & Incident Status */}
                            <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

                                <div className="min-w-0 xl:col-span-2">
                                    <DeploymentSuccessChart
                                        overview={overview}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <IncidentStatusChart
                                        data={incidentStats?.status}
                                    />
                                </div>

                            </section>

                            {/* Incident Severity & Recent Failures */}
                            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                                <div className="min-w-0">
                                    <IncidentSeverityChart
                                        data={incidentStats?.severity}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <RecentFailures
                                        data={recentFailures?.failures || []}
                                        count={recentFailures?.count || 0}
                                    />
                                </div>

                            </section>

                            {/* Project Performance */}
                            <section>
                                <ProjectPerformanceTable
                                    data={projectPerformance}
                                />
                            </section>

                        </div>
                    )}
                </>
            )}

        </div>
    );
};

export default Analytics;