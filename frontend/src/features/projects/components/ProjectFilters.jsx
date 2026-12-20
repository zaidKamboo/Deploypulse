import { Search } from "lucide-react";

const ProjectFilters = ({
    search,
    setSearch,
    environment,
    setEnvironment,
}) => {
    return (
        <section
            aria-label="Project filters"
            className="flex flex-col gap-3 sm:flex-row"
        >
            {/* Search */}
            <div className="relative min-w-0 flex-1">
                <Search
                    size={18}
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search projects..."
                    aria-label="Search projects"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#11141a] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-emerald-400/40"
                />
            </div>

            {/* Environment filter */}
            <select
                value={environment}
                onChange={(event) => setEnvironment(event.target.value)}
                aria-label="Filter by environment"
                className="w-full rounded-lg border border-white/[0.08] bg-[#11141a] px-4 py-3 text-sm text-zinc-300 outline-none focus:border-emerald-400/40 sm:w-52"
            >
                <option value="all">All environments</option>
                <option value="development">Development</option>
                <option value="staging">Staging</option>
                <option value="production">Production</option>
            </select>
        </section>
    );
};

export default ProjectFilters;