import { FolderOpen, Plus, SearchX } from "lucide-react";

const ProjectEmptyState = ({
    hasProjects = false,
    hasFilters = false,
    onCreate,
    onClearFilters,
}) => {
    const isFilteredEmpty = hasProjects && hasFilters;

    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.12] bg-[#11141a] px-5 py-14 text-center">
            <div className="mb-4 rounded-2xl bg-white/[0.04] p-4">
                {isFilteredEmpty ? (
                    <SearchX size={34} className="text-zinc-500" />
                ) : (
                    <FolderOpen size={34} className="text-zinc-500" />
                )}
            </div>

            <h3 className="font-semibold text-white">
                {isFilteredEmpty ? "No matching projects" : "No projects yet"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">
                {isFilteredEmpty
                    ? "We couldn't find any projects matching your search or selected environment. Try adjusting your filters."
                    : "Create your first project to start tracking deployments and incidents."}
            </p>

            {isFilteredEmpty ? (
                <button
                    type="button"
                    onClick={onClearFilters}
                    className="mt-5 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"
                >
                    Clear filters
                </button>
            ) : (
                <button
                    type="button"
                    onClick={onCreate}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300"
                >
                    <Plus size={17} />
                    Create your first project
                </button>
            )}
        </div>
    );
};

export default ProjectEmptyState;