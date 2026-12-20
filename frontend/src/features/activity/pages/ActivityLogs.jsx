import { useEffect, useState } from "react";
import {
  Activity as ActivityIcon,
  RefreshCw,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import ActivityCard from "../components/ActivityCard";
import ActivityStats from "../components/ActivityStats";
import ActivityFilters from "../components/ActivityFilters";
import ActivityEmptyState from "../components/ActivityEmptyState";

import { useActivities } from "../hooks/useActivities";
import { useProjects } from "../../projects/hooks/useProjects";

const PAGE_SIZE = 10;

const ActivityLogs = () => {
  // Pagination
  const [page, setPage] = useState(1);

  // Filters
  const [project, setProject] = useState("all");
  const [actionInput, setActionInput] = useState("");
  const [action, setAction] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Debounce action filter
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAction(actionInput.trim() || "all");
      setPage(1);
    }, 400);

    return () => clearTimeout(timeout);
  }, [actionInput]);

  // Reset pagination when other filters change
  const handleProjectChange = (value) => {
    setProject(value);
    setPage(1);
  };

  const handleStartDateChange = (value) => {
    setStartDate(value);
    setPage(1);
  };

  const handleEndDateChange = (value) => {
    setEndDate(value);
    setPage(1);
  };

  // Fetch activities
  const {
    data: activityData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useActivities({
    page,
    limit: PAGE_SIZE,
    project,
    action,
    startDate,
    endDate,
  });

  // Fetch projects for filter dropdown
  const {
    data: projectData,
    isLoading: isProjectsLoading,
  } = useProjects(1, 100);

  // API response
  const activities = activityData?.activities || [];
  const total = activityData?.total || 0;
  const totalPages = activityData?.pages || 1;

  const projects = projectData?.projects || [];

  const hasFilters =
    project !== "all" ||
    actionInput.trim() !== "" ||
    Boolean(startDate) ||
    Boolean(endDate);

  // Clear filters
  const handleClearFilters = () => {
    setProject("all");
    setActionInput("");
    setAction("all");
    setStartDate("");
    setEndDate("");
    setPage(1);
  };

  // Pagination
  const handlePreviousPage = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const handleNextPage = () => {
    setPage((current) => Math.min(totalPages, current + 1));
  };

  return (
    <div className="min-w-0 space-y-6 pb-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/10 bg-emerald-400/10">
              <ActivityIcon
                size={19}
                className="text-emerald-400"
              />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white">
              Activity Logs
            </h1>
          </div>

          <p className="mt-2 text-sm text-zinc-500">
            Track all project, deployment and incident activities.
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#11141a] px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-emerald-400/30 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={isFetching ? "animate-spin" : ""}
          />
          Refresh Activities
        </button>
      </div>

      {/* Statistics */}
      <ActivityStats
        activities={activities}
        total={total}
        isLoading={isLoading}
      />

      {/* Filters */}
      <ActivityFilters
        projects={projects}
        project={project}
        setProject={handleProjectChange}
        action={actionInput}
        setAction={setActionInput}
        startDate={startDate}
        setStartDate={handleStartDateChange}
        endDate={endDate}
        setEndDate={handleEndDateChange}
        onClear={handleClearFilters}
      />

      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">
            Activity Timeline
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            {total} activit{total === 1 ? "y" : "ies"} found
          </p>
        </div>

        {isFetching && !isLoading && (
          <span className="text-xs text-emerald-400">
            Updating activities...
          </span>
        )}
      </div>

      {/* Error State */}
      {isError && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={19}
              className="mt-0.5 shrink-0 text-red-400"
            />

            <div>
              <p className="text-sm font-medium text-red-400">
                Failed to load activity logs
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                {error?.response?.data?.message ||
                  error?.message ||
                  "Something went wrong. Please try again."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            className="shrink-0 rounded-lg border border-red-400/20 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-400/10"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading && !isError && (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-xl border border-white/[0.07] bg-[#11141a]"
            />
          ))}
        </div>
      )}

      {/* Activity Timeline */}
      {!isLoading && !isError && activities.length > 0 && (
        <>
          <div
            className={`space-y-3 transition-opacity ${isFetching ? "opacity-60" : ""
              }`}
          >
            {activities.map((activity) => (
              <ActivityCard
                key={activity._id}
                activity={activity}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-5 sm:flex-row">

              <p className="text-xs text-zinc-500">
                Page {page} of {totalPages}
                {" · "}
                {total} total activities
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePreviousPage}
                  disabled={page === 1 || isFetching}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#11141a] px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-emerald-400/30 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={
                    page >= totalPages || isFetching
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#11141a] px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-emerald-400/30 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!isLoading && !isError && activities.length === 0 && (
        <ActivityEmptyState
          hasFilters={hasFilters}
          onClearFilters={handleClearFilters}
        />
      )}
    </div>
  );
};

export default ActivityLogs;