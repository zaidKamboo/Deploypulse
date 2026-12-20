import { ArrowUpRight, Plus } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const WelcomeSection = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const currentHour = new Date().getHours();

    const greeting =
        currentHour < 12
            ? "Good morning"
            : currentHour < 17
                ? "Good afternoon"
                : "Good evening";

    const formattedDate = new Intl.DateTimeFormat("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date());

    return (
        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#151c20] via-[#11151a] to-[#101318] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
                <div className="mb-3 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs font-medium tracking-wide text-emerald-400">
                        DEPLOYPULSE WORKSPACE
                    </span>
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {greeting}, {user?.name?.split(" ")[0] || "Developer"} 👋
                </h1>

                <p className="mt-2 text-sm text-zinc-400">
                    Here's what's happening across your deployments today.
                </p>

                <p className="mt-4 text-xs text-zinc-500">{formattedDate}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={() => navigate("/projects")}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-[#07110c] transition hover:bg-emerald-300"
                >
                    <Plus size={17} />
                    New Project
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/deployments")}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
                >
                    View Deployments
                    <ArrowUpRight size={16} />
                </button>
            </div>
        </section>
    );
};

export default WelcomeSection;