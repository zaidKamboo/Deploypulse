import { Rocket, Plus } from "lucide-react";

const DeploymentEmptyState = ({ onCreate }) => {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#111827]/60 px-6 py-16 text-center">
            <div className="mb-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-emerald-400">
                <Rocket size={32} />
            </div>

            <h3 className="text-lg font-semibold text-white">
                No deployments yet
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                Your deployment history will appear here. Create your first deployment
                to start tracking releases across your environments.
            </p>

            {onCreate && (
                <button
                    type="button"
                    onClick={onCreate}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#07120D] transition hover:bg-emerald-400"
                >
                    <Plus size={17} />
                    Create Deployment
                </button>
            )}
        </div>
    );
};

export default DeploymentEmptyState;