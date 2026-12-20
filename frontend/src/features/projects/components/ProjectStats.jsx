import { FolderKanban, SlidersHorizontal } from "lucide-react";

const ProjectStats = ({
    total,
    page,
    pages,
    projectCount,
    isLoading,
}) => {
    const stats = [
        {
            label: "Total Projects",
            value: total.toLocaleString(),
            description: "Projects in your workspace",
            icon: FolderKanban,
            iconClass: "text-emerald-400",
        },
        {
            label: "Current Page",
            value: `${page} / ${Math.max(pages, 1)}`,
            description: `Showing ${projectCount} projects on this page`,
            icon: SlidersHorizontal,
            iconClass: "text-purple-400",
        },
    ];

    return (
        <section
            aria-label="Project statistics"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className="rounded-xl border border-white/[0.07] bg-[#11141a] p-5"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-zinc-500">
                                {stat.label}
                            </p>

                            <Icon
                                size={19}
                                className={stat.iconClass}
                                aria-hidden="true"
                            />
                        </div>

                        <p className="mt-3 text-3xl font-semibold text-white">
                            {isLoading ? "—" : stat.value}
                        </p>

                        <p className="mt-2 text-xs text-zinc-500">
                            {stat.description}
                        </p>
                    </div>
                );
            })}
        </section>
    );
};

export default ProjectStats;