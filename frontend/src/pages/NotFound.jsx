import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Home,
    SearchX,
    Terminal,
} from "lucide-react";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-5 py-12">

            {/* Background Effects */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.04] blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-xl text-center">

                {/* Brand */}
                <Link
                    to="/dashboard"
                    className="mb-12 inline-flex items-center gap-2.5"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-black shadow-lg shadow-emerald-500/10">
                        <Terminal size={21} strokeWidth={2.5} />
                    </div>

                    <span className="text-lg font-bold tracking-tight text-white">
                        Deploy<span className="text-emerald-400">Pulse</span>
                    </span>
                </Link>

                {/* 404 Visual */}
                <div className="relative mb-8">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-44 w-44 rounded-full border border-emerald-400/[0.08]" />
                    </div>

                    <div className="relative flex items-center justify-center gap-2">
                        <span className="text-[110px] font-black leading-none tracking-tighter text-white/[0.08] sm:text-[150px]">
                            4
                        </span>

                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] shadow-[0_0_60px_rgba(52,211,153,0.08)] sm:h-32 sm:w-32">
                            <SearchX
                                size={54}
                                strokeWidth={1.3}
                                className="text-emerald-400 sm:h-16 sm:w-16"
                            />
                        </div>

                        <span className="text-[110px] font-black leading-none tracking-tighter text-white/[0.08] sm:text-[150px]">
                            4
                        </span>
                    </div>

                    <div className="absolute -right-2 top-2 rounded-lg border border-rose-400/20 bg-rose-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-rose-400 sm:right-12">
                        Error 404
                    </div>
                </div>

                {/* Message */}
                <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
                        Lost in deployment?
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Page not found
                    </h1>

                    <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-zinc-500 sm:text-base">
                        Looks like this route doesn't exist or the page
                        you're looking for has been moved. Let's get you
                        back on track.
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        to="/dashboard"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300 sm:w-auto"
                    >
                        <Home size={16} />
                        Back to Dashboard
                        <ArrowRight size={15} />
                    </Link>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white sm:w-auto"
                    >
                        <ArrowLeft size={16} />
                        Go Back
                    </button>
                </div>

                {/* Footer */}
                <div className="mt-16 border-t border-white/[0.06] pt-6">
                    <p className="text-xs text-zinc-600">
                        <span className="text-emerald-400">DeployPulse</span>
                        {" "}· Deployment Control Platform
                    </p>

                    <p className="mt-2 text-[10px] text-zinc-700">
                        Error Code: 404 · Resource Not Found
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotFound;