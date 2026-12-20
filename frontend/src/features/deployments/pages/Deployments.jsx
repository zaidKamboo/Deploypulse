import { useEffect, useState } from "react";
import {
    Rocket,
    Plus,
    ChevronLeft,
    ChevronRight,
    LoaderCircle,
    AlertCircle,
    X,
    RefreshCw,
} from "lucide-react";

import DeploymentCard from "../components/DeploymentCard";
import DeploymentStats from "../components/DeploymentStats";
import DeploymentFilters from "../components/DeploymentFilters";
import DeploymentModal from "../components/DeploymentModal";
import DeploymentEmptyState from "../components/DeploymentEmptyState";

import {
    useDeployments,
    useCreateDeployment,
    useUpdateDeployment,
} from "../hooks/useDeployments";

import { useProjects } from "../../projects/hooks/useProjects";

const PAGE_SIZE = 9;

const Deployments = () => {
    // Pagination and filters
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("all");
    const [environment, setEnvironment] = useState("all");

    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedDeployment, setSelectedDeployment] = useState(null);

    // Error state
    const [actionError, setActionError] = useState("");

    // Fetch deployments
    const {
        data: deploymentData,
        isLoading,
        isError,
        error,
        refetch,
        isFetching,
    } = useDeployments({
        page,
        limit: PAGE_SIZE,
        status,
        environment,
    });

    // Fetch projects for the create deployment dropdown
    const {
        data: projectData,
        isLoading: isProjectsLoading,
    } = useProjects(1, 100);

    // Deployment mutations
    const createMutation = useCreateDeployment();
    const updateMutation = useUpdateDeployment();

    // API response data
    const deployments = deploymentData?.deployments || [];
    const total = deploymentData?.total || 0;
    const pages = deploymentData?.pages || 0;

    // Project dropdown data
    const projects = projectData?.projects || [];

    // Reset pagination when filters change
    useEffect(() => {
        setPage(1);
    }, [status, environment]);

    // Open create modal
    const openCreateModal = () => {
        setSelectedDeployment(null);
        setActionError("");
        setModalOpen(true);
    };

    // Open update modal
    const openUpdateModal = (deployment) => {
        setSelectedDeployment(deployment);
        setActionError("");
        setModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
        if (createMutation.isPending || updateMutation.isPending) return;

        setModalOpen(false);
        setSelectedDeployment(null);
        setActionError("");
    };

    // Create or update deployment
    const handleSubmit = async (deploymentData) => {
        setActionError("");

        try {
            if (selectedDeployment) {
                await updateMutation.mutateAsync({
                    id: selectedDeployment._id,
                    updates: deploymentData,
                });
            } else {
                await createMutation.mutateAsync(deploymentData);
                setPage(1);
            }

            setModalOpen(false);
            setSelectedDeployment(null);
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                error.message ||
                "Unable to save deployment. Please try again."
            );

            throw error;
        }
    };

    // Clear filters
    const handleClearFilters = () => {
        setStatus("all");
        setEnvironment("all");
        setPage(1);
    };

    const isSaving =
        createMutation.isPending || updateMutation.isPending;

    const hasActiveFilters =
        status !== "all" || environment !== "all";

    return (
        <div className="min-w-0 space-y-7">

            {/* Page heading */}
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        <Rocket size={15} />
                        Deployment Center
                    </div>

                    <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        Deployments
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                        Monitor releases, track deployment status and manage your
                        application environments.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreateModal}
                    disabled={isProjectsLoading || projects.length === 0}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Plus size={18} />
                    New Deployment
                </button>
            </section>

            {/* Deployment statistics */}
            <DeploymentStats
                deployments={deployments}
                total={total}
                isLoading={isLoading}
            />

            {/* Deployment filters */}
            <DeploymentFilters
                status={status}
                setStatus={setStatus}
                environment={environment}
                setEnvironment={setEnvironment}
            />

            {/* Action errors */}
            {actionError && !modalOpen && (
                <div
                    role="alert"
                    className="flex items-center justify-between gap-3 rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-400"
                >
                    <span>{actionError}</span>

                    <button
                        type="button"
                        onClick={() => setActionError("")}
                        aria-label="Dismiss error"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Loading state */}
            {isLoading && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-56 animate-pulse rounded-xl border border-white/[0.07] bg-[#11141a]"
                        />
                    ))}
                </div>
            )}

            {/* Error state */}
            {!isLoading && isError && (
                <div className="rounded-xl border border-red-400/20 bg-[#11141a] p-8 text-center">
                    <AlertCircle
                        size={30}
                        className="mx-auto mb-3 text-red-400"
                    />

                    <h3 className="font-medium text-white">
                        Unable to load deployments
                    </h3>

                    <p className="mt-2 text-sm text-zinc-500">
                        {error?.response?.data?.message ||
                            "Please check your connection and try again."}
                    </p>

                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300"
                    >
                        <RefreshCw size={15} />
                        Try again
                    </button>
                </div>
            )}

            {/* Deployment list */}
            {!isLoading && !isError && (
                <>
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-base font-semibold text-white">
                                Deployment History

                                <span className="ml-2 text-sm font-normal text-zinc-500">
                                    ({total})
                                </span>
                            </h2>

                            <p className="mt-1 text-xs text-zinc-500">
                                Recent deployment activity across your projects.
                            </p>
                        </div>

                        {isFetching && (
                            <div className="flex items-center gap-2 text-xs text-emerald-400">
                                <LoaderCircle size={15} className="animate-spin" />
                                Updating...
                            </div>
                        )}
                    </div>

                    {/* Cards or empty state */}
                    {deployments.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                            {deployments.map((deployment) => (
                                <DeploymentCard
                                    key={deployment._id}
                                    deployment={deployment}
                                    onUpdate={openUpdateModal}
                                />
                            ))}
                        </div>
                    ) : hasActiveFilters ? (
                        <div className="rounded-xl border border-dashed border-white/[0.12] bg-[#11141a] px-5 py-14 text-center">
                            <Rocket
                                size={34}
                                className="mx-auto mb-4 text-zinc-600"
                            />

                            <h3 className="font-medium text-white">
                                No matching deployments
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-500">
                                No deployments match your selected status or environment.
                                Try changing your filters.
                            </p>

                            <button
                                type="button"
                                onClick={handleClearFilters}
                                className="mt-5 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                            >
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <DeploymentEmptyState onCreate={openCreateModal} />
                    )}

                    {/* Pagination */}
                    {pages > 1 && (
                        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-5 sm:flex-row">
                            <p className="text-xs text-zinc-500">
                                Page {page} of {pages} · {total} deployments
                            </p>

                            <div className="flex w-full items-center gap-2 sm:w-auto">
                                <button
                                    type="button"
                                    disabled={page <= 1 || isFetching}
                                    onClick={() => setPage((previous) => previous - 1)}
                                    className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-white/[0.08] px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
                                >
                                    <ChevronLeft size={16} />
                                    Previous
                                </button>

                                <button
                                    type="button"
                                    disabled={page >= pages || isFetching}
                                    onClick={() => setPage((previous) => previous + 1)}
                                    className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-white/[0.08] px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
                                >
                                    Next
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Create / Update modal */}
            <DeploymentModal
                isOpen={modalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                projects={projects}
                deployment={selectedDeployment}
                isSubmitting={isSaving}
            />

        </div>
    );
};

export default Deployments;