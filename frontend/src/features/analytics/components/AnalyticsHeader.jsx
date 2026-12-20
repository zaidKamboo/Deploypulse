import { Activity, Sparkles } from "lucide-react";

const AnalyticsHeader = () => {
    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10">
                        <Activity size={15} className="text-emerald-400" />
                    </div>

                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                        Insights & Monitoring
                    </span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Analytics
                </h1>

                <p className="mt-1 text-sm text-slate-400">
                    Monitor deployment performance, incidents and project health.
                </p>
            </div>

            <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 sm:flex">
                <Sparkles size={14} className="text-emerald-400" />
                <span className="text-xs font-medium text-emerald-300">
                    Real-time insights
                </span>
            </div>
        </div>
    );
};

export default AnalyticsHeader;