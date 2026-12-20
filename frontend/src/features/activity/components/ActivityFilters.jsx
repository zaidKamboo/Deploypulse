import {
    Filter,
    RotateCcw,
    FolderKanban,
    CalendarDays,
    ListFilter,
} from "lucide-react";

const ActivityFilters = ({
    projects = [],
    project,
    setProject,
    action,
    setAction,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    onClear,
}) => {
    const hasFilters =
        project !== "all" ||
        action !== "all" ||
        Boolean(startDate) ||
        Boolean(endDate);

    return (
        <div className="rounded-xl border border-white/[0.07] bg-[#11141a] p-4 sm:p-5">

            {/* Header */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <Filter size={17} className="text-emerald-400" />

                    <h3 className="text-sm font-semibold text-white">
                        Filter Activities
                    </h3>
                </div>

                {hasFilters && (
                    <button
                        type="button"
                        onClick={onClear}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-emerald-400"
                    >
                        <RotateCcw size={13} />
                        Clear Filters
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

                {/* Project Filter */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                        <FolderKanban size={13} />
                        Project
                    </label>

                    <select
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
                        className="w-full rounded-lg border border-white/[0.08] bg-[#0d1015] px-3 py-2.5 text-sm text-zinc-300 outline-none transition focus:border-emerald-400/40"
                    >
                        <option value="all">All Projects</option>

                        {projects.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Action Filter */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                        <ListFilter size={13} />
                        Action
                    </label>

                    <input
                        type="text"
                        value={action === "all" ? "" : action}
                        onChange={(e) =>
                            setAction(e.target.value || "all")
                        }
                        placeholder="Search action..."
                        maxLength={100}
                        className="w-full rounded-lg border border-white/[0.08] bg-[#0d1015] px-3 py-2.5 text-sm text-zinc-300 outline-none transition placeholder:text-zinc-600 focus:border-emerald-400/40"
                    />
                </div>

                {/* Start Date */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                        <CalendarDays size={13} />
                        Start Date
                    </label>

                    <input
                        type="date"
                        value={startDate}
                        max={endDate || undefined}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full rounded-lg border border-white/[0.08] bg-[#0d1015] px-3 py-2.5 text-sm text-zinc-300 outline-none transition focus:border-emerald-400/40"
                    />
                </div>

                {/* End Date */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                        <CalendarDays size={13} />
                        End Date
                    </label>

                    <input
                        type="date"
                        value={endDate}
                        min={startDate || undefined}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full rounded-lg border border-white/[0.08] bg-[#0d1015] px-3 py-2.5 text-sm text-zinc-300 outline-none transition focus:border-emerald-400/40"
                    />
                </div>
            </div>
        </div>
    );
};

export default ActivityFilters;