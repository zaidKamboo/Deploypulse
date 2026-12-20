import { Filter } from "lucide-react";

const DeploymentFilters = ({
    status,
    setStatus,
    environment,
    setEnvironment,
}) => {
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#11141a] p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <Filter size={17} />
                Filters
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Status Filter */}
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#11141b] px-3 py-2.5 text-sm text-gray-200 outline-none transition focus:border-emerald-500"
                    aria-label="Filter by deployment status"
                >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="success">Successful</option>
                    <option value="failed">Failed</option>
                </select>

                {/* Environment Filter */}
                <select
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#11141a] px-3 py-2.5 text-sm text-gray-200 outline-none transition focus:border-emerald-500"
                    aria-label="Filter by deployment environment"
                >
                    <option value="all">All Environments</option>
                    <option value="development">Development</option>
                    <option value="staging">Staging</option>
                    <option value="production">Production</option>
                </select>
            </div>
        </div>
    );
};

export default DeploymentFilters;