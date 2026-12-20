import { useMemo, useState } from "react";
import {
    ArrowDownWideNarrow,
    ArrowUpWideNarrow,
    FolderKanban,
    ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";

const getSuccessColor = (rate) => {
    if (rate >= 90) return "text-emerald-400";
    if (rate >= 70) return "text-amber-400";
    return "text-rose-400";
};

const getEnvironmentStyle = (environment) => {
    const styles = {
        production:
            "bg-rose-400/[0.08] text-rose-400 border-rose-400/20",
        staging:
            "bg-amber-400/[0.08] text-amber-400 border-amber-400/20",
        development:
            "bg-emerald-400/[0.08] text-emerald-400 border-emerald-400/20",
    };

    return (
        styles[environment?.toLowerCase()] ||
        "bg-white/[0.04] text-zinc-400 border-white/[0.08]"
    );
};

const ProjectPerformanceTable = ({ data = [] }) => {
    const [sortBy, setSortBy] = useState("totalDeployments");
    const [sortDirection, setSortDirection] = useState("desc");

    const sortedProjects = useMemo(() => {
        return [...data].sort((a, b) => {
            const first = Number(a[sortBy] || 0);
            const second = Number(b[sortBy] || 0);

            return sortDirection === "asc"
                ? first - second
                : second - first;
        });
    }, [data, sortBy, sortDirection]);

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortDirection((current) =>
                current === "asc" ? "desc" : "asc"
            );
        } else {
            setSortBy(field);
            setSortDirection("desc");
        }
    };

    const SortButton = ({ label, field }) => (
        <button
            type="button"
            onClick={() => handleSort(field)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
        >
            {label}

            {sortBy === field &&
                (sortDirection === "asc" ? (
                    <ArrowUpWideNarrow size={13} />
                ) : (
                    <ArrowDownWideNarrow size={13} />
                ))}
        </button>
    );

    return (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11141a] transition-colors hover:border-white/[0.12]">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] p-5 sm:p-6">
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="rounded-lg border border-emerald-400/10 bg-emerald-400/[0.07] p-2">
                            <FolderKanban
                                size={17}
                                className="text-emerald-400"
                            />
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            Project Performance
                        </h3>
                    </div>

                    <p className="text-sm text-zinc-500">
                        Deployment and incident performance by project
                    </p>
                </div>

                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-zinc-400">
                    {data.length} Projects
                </span>
            </div>

            {/* Table */}
            {sortedProjects.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] text-left">
                        <thead>
                            <tr className="border-b border-white/[0.06] bg-[#111113] text-xs text-zinc-500">
                                <th className="px-5 py-4 font-medium">
                                    Project
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    <SortButton
                                        label="Deployments"
                                        field="totalDeployments"
                                    />
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    <SortButton
                                        label="Successful"
                                        field="successfulDeployments"
                                    />
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    <SortButton
                                        label="Failed"
                                        field="failedDeployments"
                                    />
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    <SortButton
                                        label="Success Rate"
                                        field="successRate"
                                    />
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    <SortButton
                                        label="Incidents"
                                        field="totalIncidents"
                                    />
                                </th>

                                <th className="px-5 py-4 font-medium">
                                    <SortButton
                                        label="Active"
                                        field="activeIncidents"
                                    />
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-white/[0.05]">
                            {sortedProjects.map((project) => {
                                const successRate = Number(
                                    project.successRate || 0
                                );

                                return (
                                    <tr
                                        key={project.projectId}
                                        className="transition-colors hover:bg-white/[0.025]"
                                    >
                                        {/* Project */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/10 bg-emerald-400/[0.07]">
                                                    <FolderKanban
                                                        size={16}
                                                        className="text-emerald-400"
                                                    />
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="max-w-44 truncate text-sm font-medium text-white">
                                                        {project.projectName}
                                                    </p>

                                                    <span
                                                        className={`mt-1 inline-flex rounded-md border px-2 py-0.5 text-[10px] capitalize ${getEnvironmentStyle(project.environment)}`}
                                                    >
                                                        {project.environment || "Unknown"}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Total Deployments */}
                                        <td className="px-5 py-4 text-sm font-medium text-white">
                                            {project.totalDeployments || 0}
                                        </td>

                                        {/* Successful */}
                                        <td className="px-5 py-4">
                                            <span className="text-sm font-medium text-emerald-400">
                                                {project.successfulDeployments || 0}
                                            </span>
                                        </td>

                                        {/* Failed */}
                                        <td className="px-5 py-4">
                                            <span className="text-sm font-medium text-rose-400">
                                                {project.failedDeployments || 0}
                                            </span>
                                        </td>

                                        {/* Success Rate */}
                                        <td className="px-5 py-4">
                                            <div className="w-28">
                                                <div className="mb-2 flex items-center justify-between">
                                                    <span
                                                        className={`text-sm font-semibold ${getSuccessColor(successRate)}`}
                                                    >
                                                        {successRate.toFixed(2)}%
                                                    </span>
                                                </div>

                                                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                                                    <div
                                                        className="h-full rounded-full bg-emerald-400 transition-all"
                                                        style={{
                                                            width: `${Math.min(100, Math.max(0, successRate))}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        {/* Total Incidents */}
                                        <td className="px-5 py-4 text-sm text-zinc-300">
                                            {project.totalIncidents || 0}
                                        </td>

                                        {/* Active Incidents */}
                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${project.activeIncidents > 0
                                                    ? "bg-rose-400/[0.08] text-rose-400"
                                                    : "bg-emerald-400/[0.08] text-emerald-400"
                                                    }`}
                                            >
                                                {project.activeIncidents || 0}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-14">
                    <FolderKanban
                        size={32}
                        className="mb-3 text-zinc-600"
                    />

                    <p className="text-sm font-medium text-zinc-300">
                        No project performance data
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                        Project analytics will appear here.
                    </p>

                    <Link
                        to="/projects"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                        View Projects
                        <ExternalLink size={14} />
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ProjectPerformanceTable;