import { Filter, RotateCcw } from "lucide-react";

const IncidentFilters = ({
    status,
    setStatus,
    severity,
    setSeverity,
}) => {
    const hasActiveFilters =
        status !== "all" || severity !== "all";

    const clearFilters = () => {
        setStatus("all");
        setSeverity("all");
    };

    const selectClass =
        "w-full min-w-0 appearance-none rounded-lg border border-white/[0.08] bg-[#0d1015] px-4 py-3 text-sm text-zinc-300 outline-none transition focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10";

    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#11141a] p-4 sm:p-5">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

                {/* Filter heading */}
                <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-zinc-300">
                    <Filter size={17} className="text-emerald-400" />
                    Filters
                </div>

                {/* Filter controls */}
                <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2">

                    {/* Status */}
                    <div>
                        <label
                            htmlFor="incident-status"
                            className="sr-only"
                        >
                            Filter by status
                        </label>

                        <select
                            id="incident-status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className={selectClass}
                        >
                            <option value="all">All Statuses</option>
                            <option value="open">Open</option>
                            <option value="investigating">Investigating</option>
                            <option value="resolved">Resolved</option>
                        </select>
                    </div>

                    {/* Severity */}
                    <div>
                        <label
                            htmlFor="incident-severity"
                            className="sr-only"
                        >
                            Filter by severity
                        </label>

                        <select
                            id="incident-severity"
                            value={severity}
                            onChange={(e) => setSeverity(e.target.value)}
                            className={selectClass}
                        >
                            <option value="all">All Severities</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical</option>
                        </select>
                    </div>
                </div>

                {/* Clear filters */}
                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/[0.08] px-4 py-3 text-sm font-medium text-zinc-400 transition hover:border-red-400/20 hover:bg-red-400/[0.05] hover:text-red-400"
                    >
                        <RotateCcw size={15} />
                        Clear filters
                    </button>
                )}
            </div>
        </section>
    );
};

export default IncidentFilters;