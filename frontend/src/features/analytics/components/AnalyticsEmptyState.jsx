import {
    BarChart3,
    FolderKanban,
    Rocket,
    ArrowRight,
    Activity,
} from "lucide-react";
import { Link } from "react-router-dom";

const AnalyticsEmptyState = ({ hasProjects = true }) => {
    if (!hasProjects) {
        return (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                    <FolderKanban size={30} className="text-blue-400" />
                </div>

                <h2 className="text-xl font-bold text-white">
                    No projects found
                </h2>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                    Create your first project to start tracking deployment
                    performance, incidents and infrastructure health.
                </p>

                <Link
                    to="/projects"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                    <FolderKanban size={16} />
                    Create a project
                    <ArrowRight size={15} />
                </Link>
            </div>
        );
    }

    return (
        <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
            <div className="relative mb-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                    <BarChart3 size={30} className="text-emerald-400" />
                </div>

                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-slate-950 bg-slate-800">
                    <Activity size={13} className="text-slate-400" />
                </span>
            </div>

            <h2 className="text-xl font-bold text-white">
                No analytics data yet
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                Your projects are ready, but there is no deployment or incident
                activity in the selected date range. Once activity starts,
                your analytics will appear here.
            </p>

            <Link
                to="/deployments"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-500/40 hover:bg-slate-800/80"
            >
                <Rocket size={16} className="text-emerald-400" />
                View deployments
                <ArrowRight size={15} />
            </Link>
        </div>
    );
};

export default AnalyticsEmptyState;