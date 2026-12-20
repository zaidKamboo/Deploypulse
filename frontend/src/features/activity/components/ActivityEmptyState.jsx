import {
    Activity,
    SearchX,
    RefreshCcw,
    History,
} from "lucide-react";

const ActivityEmptyState = ({
    hasFilters = false,
    onClearFilters,
}) => {
    return (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.10] bg-[#11141a] px-5 py-12 text-center">

            {/* Icon */}
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.07]">
                {hasFilters ? (
                    <SearchX
                        size={30}
                        className="text-zinc-400"
                    />
                ) : (
                    <History
                        size={30}
                        className="text-emerald-400"
                    />
                )}
            </div>

            {/* Heading */}
            <h3 className="text-lg font-semibold text-white">
                {hasFilters
                    ? "No matching activities"
                    : "No activity history yet"}
            </h3>

            {/* Description */}
            <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
                {hasFilters
                    ? "We couldn't find any activities matching your selected filters. Try adjusting your search criteria."
                    : "Your platform activity will appear here. Deployment updates, incident reports and project actions will be tracked automatically."}
            </p>

            {/* Clear Filters */}
            {hasFilters && (
                <button
                    type="button"
                    onClick={onClearFilters}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/[0.08] px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.05] hover:text-emerald-400"
                >
                    <RefreshCcw size={14} />
                    Clear Filters
                </button>
            )}

            {/* Supporting Note */}
            {!hasFilters && (
                <div className="mt-7 flex items-center gap-2 text-xs text-zinc-600">
                    <Activity size={13} />
                    <span>Your activity timeline will update automatically.</span>
                </div>
            )}
        </div>
    );
};

export default ActivityEmptyState;