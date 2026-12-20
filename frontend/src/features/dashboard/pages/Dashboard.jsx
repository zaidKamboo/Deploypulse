import { useState } from "react";

import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Rocket,
} from "lucide-react";

import WelcomeSection from "../components/WelcomeSection";
import DeploymentChart from "../components/DeploymentChart";
import IncidentChart from "../components/IncidentChart";
import RecentDeployments from "../components/RecentDeployments";
import ActivityFeed from "../components/ActivityFeed";

import {
  useDashboard,
  useDashboardDeployments,
  useDashboardIncidents,
  useDashboardActivities,
} from "../hooks/useDashboard";

// --------------------------------------------------
// Statistics configuration
// --------------------------------------------------

const statConfig = [
  {
    key: "totalProjects",
    label: "Total Projects",
    icon: FolderKanban,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    description: "Projects in your workspace",
  },
  {
    key: "totalDeployments",
    label: "Total Deployments",
    icon: Rocket,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    description: "All recorded deployments",
  },
  {
    key: "successfulDeployments",
    label: "Successful Deployments",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    description: "Deployment success rate",
  },
  {
    key: "activeIncidents",
    label: "Open Incidents",
    icon: AlertCircle,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    description: "Incidents requiring attention",
  },
];

// --------------------------------------------------
// Statistics card
// --------------------------------------------------

const StatCard = ({ stat, value, successRate }) => {
  const Icon = stat.icon;

  return (
    <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5 transition-colors hover:border-white/[0.14]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-500">
            {stat.label}
          </p>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
            {Number(value ?? 0).toLocaleString("en-IN")}
          </h3>
        </div>

        <div className={`rounded-lg p-2.5 ${stat.bg} ${stat.color}`}>
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-4 text-xs text-zinc-500">
        {stat.key === "successfulDeployments"
          ? `${Number(successRate ?? 0).toFixed(1)}% success rate`
          : stat.description}
      </p>
    </div>
  );
};

// --------------------------------------------------
// Dashboard loader
// --------------------------------------------------

const DashboardLoader = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {Array.from({ length: 4 }).map((_, index) => (
      <div
        key={index}
        className="h-36 animate-pulse rounded-xl border border-white/[0.07] bg-[#11141a]"
      />
    ))}
  </div>
);

// --------------------------------------------------
// Dashboard error
// --------------------------------------------------

const DashboardError = ({ onRetry }) => (
  <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-6 text-center">
    <AlertCircle
      className="mx-auto mb-3 text-red-400"
      size={28}
    />

    <h3 className="font-medium text-white">
      Unable to load dashboard
    </h3>

    <p className="mt-2 text-sm text-zinc-500">
      Something went wrong while fetching your dashboard data.
    </p>

    <button
      type="button"
      onClick={onRetry}
      className="mt-4 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-medium text-black transition hover:bg-emerald-300"
    >
      Try again
    </button>
  </div>
);

// --------------------------------------------------
// Reusable pagination
// --------------------------------------------------

const Pagination = ({
  page,
  pages,
  total,
  limit,
  onPageChange,
  isFetching,
}) => {
  const currentPage = Number(page || 1);
  const totalPages = Number(pages || 0);
  const totalRecords = Number(total || 0);

  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, totalRecords);

  return (
    <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-zinc-500">
        Showing{" "}
        <span className="font-medium text-zinc-300">
          {start}-{end}
        </span>{" "}
        of{" "}
        <span className="font-medium text-zinc-300">
          {totalRecords}
        </span>{" "}
        records
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1 || isFetching}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={15} />
          Previous
        </button>

        <span className="min-w-16 text-center text-xs text-zinc-400">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          disabled={currentPage >= totalPages || isFetching}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

// --------------------------------------------------
// Section loading
// --------------------------------------------------

const SectionLoader = ({ rows = 3 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, index) => (
      <div
        key={index}
        className="h-16 animate-pulse rounded-lg bg-white/[0.03]"
      />
    ))}
  </div>
);

// --------------------------------------------------
// Section error
// --------------------------------------------------

const SectionError = ({ onRetry }) => (
  <div className="rounded-lg border border-red-400/20 bg-red-400/5 p-5 text-center">
    <p className="text-sm text-red-300">
      Unable to load records.
    </p>

    <button
      type="button"
      onClick={onRetry}
      className="mt-2 text-xs font-medium text-emerald-400 hover:text-emerald-300"
    >
      Try again
    </button>
  </div>
);

// --------------------------------------------------
// Recent incidents
// --------------------------------------------------

const RecentIncidents = ({ incidents = [] }) => {
  const severityStyles = {
    low: "bg-blue-400/10 text-blue-400",
    medium: "bg-yellow-400/10 text-yellow-400",
    high: "bg-orange-400/10 text-orange-400",
    critical: "bg-red-400/10 text-red-400",
  };

  const statusStyles = {
    open: "text-red-400",
    investigating: "text-yellow-400",
    resolved: "text-emerald-400",
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (!incidents.length) {
    return (
      <div className="rounded-lg border border-white/[0.06] py-10 text-center">
        <CheckCircle2
          size={28}
          className="mx-auto mb-3 text-emerald-400"
        />

        <p className="text-sm text-zinc-400">
          No incidents found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {incidents.map((incident) => (
        <div
          key={incident._id}
          className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-white/[0.12]"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="min-w-0">
              <h4 className="truncate text-sm font-medium text-white">
                {incident.title}
              </h4>

              <p className="mt-1 text-xs text-zinc-500">
                {incident.project?.name || "Unknown project"}
              </p>

              <p className="mt-2 line-clamp-2 text-xs text-zinc-400">
                {incident.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span
                className={`rounded-md px-2 py-1 text-[10px] font-medium capitalize ${severityStyles[incident.severity] ||
                  "bg-zinc-400/10 text-zinc-400"
                  }`}
              >
                {incident.severity || "Unknown"}
              </span>

              <span
                className={`text-xs font-medium capitalize ${statusStyles[incident.status] ||
                  "text-zinc-400"
                  }`}
              >
                {incident.status || "Unknown"}
              </span>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-zinc-600">
            Created {formatDate(incident.createdAt)}
          </p>
        </div>
      ))}
    </div>
  );
};

// --------------------------------------------------
// Main dashboard
// --------------------------------------------------

const Dashboard = () => {
  // Independent pagination states
  const [deploymentPage, setDeploymentPage] = useState(1);
  const [incidentPage, setIncidentPage] = useState(1);
  const [activityPage, setActivityPage] = useState(1);

  // Pagination limits
  const deploymentLimit = 5;
  const incidentLimit = 5;
  const activityLimit = 10;

  // Chart data limit
  const chartDeploymentLimit = 100;

  // --------------------------------------------------
  // Dashboard overview
  // --------------------------------------------------

  const {
    data: dashboardData,
    isLoading: dashboardLoading,
    isError: dashboardError,
    refetch: refetchDashboard,
  } = useDashboard();

  // --------------------------------------------------
  // Deployment chart data
  // Independent query: up to 100 deployments
  // --------------------------------------------------

  const {
    data: chartDeploymentData,
    isLoading: chartDeploymentsLoading,
    isError: chartDeploymentsError,
    refetch: refetchChartDeployments,
  } = useDashboardDeployments({
    page: 1,
    limit: chartDeploymentLimit,
  });

  // --------------------------------------------------
  // Paginated deployments
  // --------------------------------------------------

  const {
    data: deploymentData,
    isLoading: deploymentsLoading,
    isFetching: deploymentsFetching,
    isError: deploymentsError,
    refetch: refetchDeployments,
  } = useDashboardDeployments({
    page: deploymentPage,
    limit: deploymentLimit,
  });

  // --------------------------------------------------
  // Paginated incidents
  // --------------------------------------------------

  const {
    data: incidentData,
    isLoading: incidentsLoading,
    isFetching: incidentsFetching,
    isError: incidentsError,
    refetch: refetchIncidents,
  } = useDashboardIncidents({
    page: incidentPage,
    limit: incidentLimit,
  });

  // --------------------------------------------------
  // Paginated activities
  // --------------------------------------------------

  const {
    data: activityData,
    isLoading: activitiesLoading,
    isFetching: activitiesFetching,
    isError: activitiesError,
    refetch: refetchActivities,
  } = useDashboardActivities({
    page: activityPage,
    limit: activityLimit,
  });

  // --------------------------------------------------
  // Initial dashboard loading
  // --------------------------------------------------

  if (dashboardLoading) {
    return (
      <div className="space-y-8">
        <div className="h-48 animate-pulse rounded-2xl bg-[#11141a]" />
        <DashboardLoader />
      </div>
    );
  }

  if (dashboardError) {
    return <DashboardError onRetry={refetchDashboard} />;
  }

  // --------------------------------------------------
  // Dashboard data
  // --------------------------------------------------

  const stats = dashboardData?.stats || {};

  // Chart data: independent deployment API query
  const chartDeployments =
    chartDeploymentData?.deployments || [];

  // Paginated section data
  const deployments =
    deploymentData?.deployments || [];

  const incidents =
    incidentData?.incidents || [];

  const activities =
    activityData?.activities || [];

  // Dashboard recent incidents are no longer needed
  // because the incident chart uses backend aggregate stats.

  return (
    <div className="space-y-8">
      <WelcomeSection />

      {/* ==========================================
                PLATFORM OVERVIEW
            ========================================== */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            Platform Overview
          </h2>

          <span className="text-xs text-zinc-500">
            All time
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statConfig.map((stat) => (
            <StatCard
              key={stat.key}
              stat={stat}
              value={stats[stat.key] ?? 0}
              successRate={stats.successRate ?? 0}
            />
          ))}
        </div>
      </section>

      {/* ==========================================
                DEPLOYMENT ANALYTICS
            ========================================== */}

      <section>
        <div className="mb-4 flex items-center gap-2">
          <Activity
            size={17}
            className="text-emerald-400"
          />

          <h2 className="text-base font-semibold text-white">
            Deployment Analytics
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">

          {/* Deployment Activity Chart */}

          <div className="xl:col-span-2">
            {chartDeploymentsLoading ? (
              <div className="h-[450px] animate-pulse rounded-xl border border-white/[0.07] bg-[#11141a]" />
            ) : chartDeploymentsError ? (
              <div className="flex h-[450px] flex-col items-center justify-center rounded-xl border border-red-400/20 bg-[#11141a]">
                <AlertCircle
                  size={28}
                  className="mb-3 text-red-400"
                />

                <p className="text-sm text-zinc-400">
                  Unable to load deployment analytics.
                </p>

                <button
                  type="button"
                  onClick={refetchChartDeployments}
                  className="mt-3 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                >
                  Retry
                </button>
              </div>
            ) : (
              <DeploymentChart
                deployments={chartDeployments}
              />
            )}
          </div>

          {/* Incident Overview Chart */}

          <IncidentChart stats={stats} />
        </div>
      </section>

      {/* ==========================================
                RECENT DEPLOYMENTS
            ========================================== */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              Recent Deployments
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Latest deployment activity across your projects
            </p>
          </div>

          {deploymentsFetching && (
            <span className="text-xs text-emerald-400">
              Updating...
            </span>
          )}
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5">
          {deploymentsLoading ? (
            <SectionLoader rows={5} />
          ) : deploymentsError ? (
            <SectionError onRetry={refetchDeployments} />
          ) : (
            <>
              <RecentDeployments
                deployments={deployments}
              />

              <Pagination
                page={deploymentData?.page}
                pages={deploymentData?.pages}
                total={deploymentData?.total}
                limit={deploymentLimit}
                onPageChange={setDeploymentPage}
                isFetching={deploymentsFetching}
              />
            </>
          )}
        </div>
      </section>

      {/* ==========================================
                RECENT INCIDENTS
            ========================================== */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              Recent Incidents
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Monitor and review reported incidents
            </p>
          </div>

          {incidentsFetching && (
            <span className="text-xs text-emerald-400">
              Updating...
            </span>
          )}
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5">
          {incidentsLoading ? (
            <SectionLoader rows={5} />
          ) : incidentsError ? (
            <SectionError onRetry={refetchIncidents} />
          ) : (
            <>
              <RecentIncidents
                incidents={incidents}
              />

              <Pagination
                page={incidentData?.page}
                pages={incidentData?.pages}
                total={incidentData?.total}
                limit={incidentLimit}
                onPageChange={setIncidentPage}
                isFetching={incidentsFetching}
              />
            </>
          )}
        </div>
      </section>

      {/* ==========================================
                RECENT ACTIVITIES
            ========================================== */}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              Recent Activities
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Track recent actions in your workspace
            </p>
          </div>

          {activitiesFetching && (
            <span className="text-xs text-emerald-400">
              Updating...
            </span>
          )}
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5">
          {activitiesLoading ? (
            <SectionLoader rows={5} />
          ) : activitiesError ? (
            <SectionError onRetry={refetchActivities} />
          ) : (
            <>
              <ActivityFeed
                activities={activities}
              />

              <Pagination
                page={activityData?.page}
                pages={activityData?.pages}
                total={activityData?.total}
                limit={activityLimit}
                onPageChange={setActivityPage}
                isFetching={activitiesFetching}
              />
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;