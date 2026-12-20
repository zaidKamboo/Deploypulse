import { useState } from "react";
import {
    Plus,
    RefreshCw,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import IncidentCard from "../components/IncidentCard";
import IncidentStats from "../components/IncidentStats";
import IncidentFilters from "../components/IncidentFilters";
import IncidentModal from "../components/IncidentModal";
import IncidentEmptyState from "../components/IncidentEmptyState";

import {
    useIncidents,
    useCreateIncident,
    useUpdateIncident,
} from "../hooks/useIncidents";

import { useProjects } from "../../projects/hooks/useProjects";

const PAGE_SIZE = 9;

const Incidents = () => {
    const [page, setPage] = useState(1);

    const [status, setStatus] = useState("all");
    const [severity, setSeverity] = useState("all");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedIncident, setSelectedIncident] = useState(null);

    // Fetch incidents
    const {
        data: incidentData,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useIncidents({
        page,
        limit: PAGE_SIZE,
        status,
        severity,
    });

    // Fetch projects for incident creation
    const {
        data: projectData,
        isLoading: isProjectsLoading,
    } = useProjects(1, 100);

    const createMutation = useCreateIncident();
    const updateMutation = useUpdateIncident();

    // API response
    const incidents = incidentData?.incidents || [];
    const total = incidentData?.total ?? 0;
    const totalPages = incidentData?.pages ?? 1;

    const projects = projectData?.projects || [];

    const isSubmitting =
        createMutation.isPending || updateMutation.isPending;

    const hasFilters =
        status !== "all" || severity !== "all";

    // Important: Empty state only when there are genuinely no records.
    const isEmpty =
        !isLoading &&
        !isError &&
        total === 0 &&
        incidents.length === 0;

    // Reset pagination when filters change
    const handleStatusChange = (value) => {
        setStatus(value);
        setPage(1);
    };

    const handleSeverityChange = (value) => {
        setSeverity(value);
        setPage(1);
    };

    const handleClearFilters = () => {
        setStatus("all");
        setSeverity("all");
        setPage(1);
    };

    // Open create modal
    const handleCreate = () => {
        setSelectedIncident(null);
        setIsModalOpen(true);
    };

    // Open edit modal
    const handleUpdate = (incident) => {
        setSelectedIncident(incident);
        setIsModalOpen(true);
    };

    // Close modal
    const handleCloseModal = () => {
        if (isSubmitting) return;

        setIsModalOpen(false);
        setSelectedIncident(null);
    };

    // Create or update incident
    const handleSubmit = async (formData) => {
        if (selectedIncident) {
            await updateMutation.mutateAsync({
                id: selectedIncident._id,
                updates: formData,
            });
        } else {
            await createMutation.mutateAsync(formData);
            setPage(1);
        }

        setIsModalOpen(false);
        setSelectedIncident(null);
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
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-400/10 bg-red-400/10">
                            <AlertCircle
                                size={19}
                                className="text-red-400"
                            />
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-white">
                            Incidents
                        </h1>
                    </div>

                    <p className="mt-2 text-sm text-zinc-500">
                        Monitor, report and manage project incidents.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleCreate}
                    disabled={isProjectsLoading || projects.length === 0}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                    <Plus size={17} />
                    Report Incident
                </button>
            </div>

            {/* Statistics */}

            <IncidentStats
                incidents={incidents}
                total={total}
                isLoading={isLoading}
            />

            {/* Filters */}

            <IncidentFilters
                status={status}
                setStatus={handleStatusChange}
                severity={severity}
                setSeverity={handleSeverityChange}
                onClear={handleClearFilters}
            />

            {/* Section Header */}

            <div className="flex flex-wrap items-center justify-between gap-3">

                <div>
                    <h2 className="text-base font-semibold text-white">
                        All Incidents
                    </h2>

                    <p className="mt-1 text-xs text-zinc-500">
                        {total} incident{total !== 1 ? "s" : ""} found
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#11141a] px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-emerald-400/30 hover:text-emerald-400 disabled:opacity-50"
                >
                    <RefreshCw
                        size={13}
                        className={isFetching ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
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
                                Failed to load incidents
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
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-72 animate-pulse rounded-xl border border-white/[0.07] bg-[#11141a]"
                        />
                    ))}
                </div>
            )}

            {/* Incidents Grid */}

            {!isLoading && !isError && incidents.length > 0 && (
                <>
                    <div
                        className={`grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 ${isFetching ? "opacity-60" : ""
                            }`}
                    >
                        {incidents.map((incident) => (
                            <IncidentCard
                                key={incident._id}
                                incident={incident}
                                onUpdate={handleUpdate}
                            />
                        ))}
                    </div>

                    {/* Pagination */}

                    {totalPages > 1 && (
                        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-5 sm:flex-row">

                            <p className="text-xs text-zinc-500">
                                Page {page} of {totalPages}
                                {" · "}
                                {total} total incidents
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

            {isEmpty && (
                <IncidentEmptyState
                    onCreate={handleCreate}
                    hasFilters={hasFilters}
                    onClearFilters={handleClearFilters}
                />
            )}

            {/* Incident Modal */}

            <IncidentModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                projects={projects}
                incident={selectedIncident}
                isSubmitting={isSubmitting}
            />

        </div>
    );
};

export default Incidents;