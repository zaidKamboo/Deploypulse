const SkeletonBlock = ({ className = "" }) => (
    <div className={`animate-pulse rounded-xl bg-slate-800/70 ${className}`} />
);

const AnalyticsSkeleton = () => {
    return (
        <div className="space-y-6" aria-label="Loading analytics" role="status">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="space-y-3">
                    <SkeletonBlock className="h-7 w-36" />
                    <SkeletonBlock className="h-4 w-64 max-w-full" />
                </div>

                <SkeletonBlock className="hidden h-10 w-32 sm:block" />
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                    >
                        <div className="flex justify-between">
                            <div className="space-y-3">
                                <SkeletonBlock className="h-4 w-28" />
                                <SkeletonBlock className="h-8 w-20" />
                            </div>

                            <SkeletonBlock className="h-11 w-11 rounded-xl" />
                        </div>

                        <SkeletonBlock className="mt-5 h-3 w-40" />
                    </div>
                ))}
            </div>

            {/* Main charts */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 xl:col-span-2">
                    <SkeletonBlock className="mb-2 h-5 w-44" />
                    <SkeletonBlock className="mb-6 h-4 w-56" />
                    <SkeletonBlock className="h-64 w-full" />
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                    <SkeletonBlock className="mb-2 h-5 w-36" />
                    <SkeletonBlock className="mb-6 h-4 w-44" />
                    <SkeletonBlock className="mx-auto h-52 w-52 rounded-full" />
                </div>
            </div>

            {/* Secondary charts */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {Array.from({ length: 2 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                    >
                        <SkeletonBlock className="mb-2 h-5 w-40" />
                        <SkeletonBlock className="mb-6 h-4 w-48" />
                        <SkeletonBlock className="h-56 w-full" />
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <SkeletonBlock className="mb-6 h-5 w-48" />

                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-4 border-b border-slate-800/70 py-4 last:border-0"
                    >
                        <SkeletonBlock className="h-9 w-9 rounded-lg" />
                        <SkeletonBlock className="h-4 flex-1" />
                        <SkeletonBlock className="h-4 w-16" />
                        <SkeletonBlock className="h-4 w-16" />
                    </div>
                ))}
            </div>

            <span className="sr-only">Loading analytics data...</span>
        </div>
    );
};

export default AnalyticsSkeleton;