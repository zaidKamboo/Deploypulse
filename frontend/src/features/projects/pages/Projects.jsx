import { useMemo, useState } from "react";
import {
    FolderKanban,
    Plus,
    ChevronLeft,
    ChevronRight,
    LoaderCircle,
    AlertCircle,
    X,
} from "lucide-react";

import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import ProjectStats from "../components/ProjectStats";
import ProjectFilters from "../components/ProjectFilters";
import ProjectEmptyState from "../components/ProjectEmptyState";

import {
    useProjects,
    useCreateProject,
    useUpdateProject,
    useDeleteProject,
} from "../hooks/useProjects";

const PAGE_SIZE = 9;

const Projects = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [environment, setEnvironment] = useState("all");

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [actionError, setActionError] = useState("");

    // Fetch projects
    const {
        data,
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useProjects(page, PAGE_SIZE);

    // Project mutations
    const createMutation = useCreateProject();
    const updateMutation = useUpdateProject();
    const deleteMutation = useDeleteProject();

    // API response data
    const projects = data?.projects || [];
    const total = data?.total || 0;
    const pages = data?.pages || 0;

    // Search and environment filtering
    // Filtering currently applies to the fetched page only.
    const filteredProjects = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return projects.filter((project) => {
            const matchesSearch =
                !normalizedSearch ||
                project.name.toLowerCase().includes(normalizedSearch) ||
                project.description?.toLowerCase().includes(normalizedSearch);

            const matchesEnvironment =
                environment === "all" ||
                project.environment === environment;

            return matchesSearch && matchesEnvironment;
        });
    }, [projects, search, environment]);

    const hasFilters =
        Boolean(search.trim()) || environment !== "all";

    // Open create modal
    const openCreateModal = () => {
        setSelectedProject(null);
        setActionError("");
        setModalOpen(true);
    };

    // Open edit modal
    const openEditModal = (project) => {
        setSelectedProject(project);
        setActionError("");
        setModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
        if (createMutation.isPending || updateMutation.isPending) return;

        setModalOpen(false);
        setSelectedProject(null);
    };

    // Create or update project
    const handleSubmit = async (projectData) => {
        setActionError("");

        try {
            if (selectedProject) {
                await updateMutation.mutateAsync({
                    id: selectedProject._id,
                    projectData,
                });
            } else {
                await createMutation.mutateAsync(projectData);
                setPage(1);
            }

            setModalOpen(false);
            setSelectedProject(null);
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                "Unable to save project. Please try again."
            );

            throw error;
        }
    };

    // Delete project
    const handleDelete = async () => {
        if (!deleteTarget) return;

        setActionError("");

        try {
            await deleteMutation.mutateAsync(deleteTarget._id);

            setDeleteTarget(null);

            // Move to previous page if current page becomes empty.
            if (projects.length === 1 && page > 1) {
                setPage((previous) => previous - 1);
            }
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                "Unable to delete project. Please try again."
            );
        }
    };

    // Clear search and environment filters
    const handleClearFilters = () => {
        setSearch("");
        setEnvironment("all");
    };

    const isSaving =
        createMutation.isPending || updateMutation.isPending;

    return (
        <div className="space-y-7">

            {/* Page heading */}
            <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        <FolderKanban size={15} />
                        Workspace
                    </div>

                    <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        Projects
                    </h1>

                    <p className="mt-2 text-sm text-zinc-500">
                        Manage your projects and deployment environments.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreateModal}
                    className="flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300"
                >
                    <Plus size={18} />
                    New Project
                </button>
            </section>

            {/* Project statistics */}
            <ProjectStats
                total={total}
                page={page}
                pages={pages}
                projectCount={projects.length}
                isLoading={isLoading}
            />

            {/* Project filters */}
            <ProjectFilters
                search={search}
                setSearch={setSearch}
                environment={environment}
                setEnvironment={setEnvironment}
            />

            {/* API action errors */}
            {actionError && !modalOpen && (
                <div
                    role="alert"
                    className="flex items-center justify-between gap-3 rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-400"
                >
                    {actionError}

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
                            className="h-52 animate-pulse rounded-xl border border-white/[0.07] bg-[#11141a]"
                        />
                    ))}
                </div>
            )}

            {/* Error state */}
            {!isLoading && isError && (
                <div className="rounded-xl border border-red-400/20 bg-[#11141a] p-8 text-center">
                    <AlertCircle
                        size={28}
                        className="mx-auto mb-3 text-red-400"
                    />

                    <h3 className="font-medium text-white">
                        Unable to load projects
                    </h3>

                    <p className="mt-2 text-sm text-zinc-500">
                        Please check your connection and try again.
                    </p>

                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="mt-5 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-300"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Project list */}
            {!isLoading && !isError && (
                <>
                    <div className="flex items-center justify-between">
                        <h2 className="text-base font-semibold text-white">
                            All Projects

                            <span className="ml-2 text-sm font-normal text-zinc-500">
                                ({total})
                            </span>
                        </h2>

                        {isFetching && (
                            <LoaderCircle
                                size={16}
                                className="animate-spin text-emerald-400"
                            />
                        )}
                    </div>

                    {/* Project cards or empty state */}
                    {filteredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {filteredProjects.map((project) => (
                                <ProjectCard
                                    key={project._id}
                                    project={project}
                                    onEdit={openEditModal}
                                    onDelete={setDeleteTarget}
                                />
                            ))}
                        </div>
                    ) : (
                        <ProjectEmptyState
                            hasProjects={projects.length > 0}
                            hasFilters={hasFilters}
                            onCreate={openCreateModal}
                            onClearFilters={handleClearFilters}
                        />
                    )}

                    {/* Pagination */}
                    {pages > 1 && (
                        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-5 sm:flex-row">
                            <p className="text-xs text-zinc-500">
                                Page {page} of {pages} · {total} projects
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={page <= 1 || isFetching}
                                    onClick={() => setPage((p) => p - 1)}
                                    className="flex items-center gap-1 rounded-lg border border-white/[0.08] px-3 py-2 text-sm text-zinc-300 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft size={16} />
                                    Previous
                                </button>

                                <button
                                    type="button"
                                    disabled={page >= pages || isFetching}
                                    onClick={() => setPage((p) => p + 1)}
                                    className="flex items-center gap-1 rounded-lg border border-white/[0.08] px-3 py-2 text-sm text-zinc-300 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Create/Edit modal */}
            <ProjectModal
                isOpen={modalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                project={selectedProject}
                isSubmitting={isSaving}
            />

            {/* Delete confirmation */}
            {deleteTarget && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-project-title"
                        className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#11141a] p-6"
                    >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-400/10 text-red-400">
                            <AlertCircle size={22} />
                        </div>

                        <h3
                            id="delete-project-title"
                            className="text-lg font-semibold text-white"
                        >
                            Delete project?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-zinc-400">
                            Are you sure you want to delete{" "}
                            <span className="font-medium text-white">
                                {deleteTarget.name}
                            </span>
                            ? Its deployments and incidents will also be deleted.
                        </p>

                        {actionError && (
                            <p role="alert" className="mt-3 text-sm text-red-400">
                                {actionError}
                            </p>
                        )}

                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                disabled={deleteMutation.isPending}
                                onClick={() => {
                                    setDeleteTarget(null);
                                    setActionError("");
                                }}
                                className="rounded-lg border border-white/[0.1] px-4 py-2.5 text-sm text-zinc-300 hover:bg-white/[0.05] disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleteMutation.isPending}
                                onClick={handleDelete}
                                className="flex items-center justify-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-400 disabled:opacity-60"
                            >
                                {deleteMutation.isPending && (
                                    <LoaderCircle
                                        size={15}
                                        className="animate-spin"
                                    />
                                )}

                                Delete project
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;