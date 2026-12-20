import {
    ShieldAlert,
    Plus,
    AlertTriangle,
} from "lucide-react";

const IncidentEmptyState = ({
    onCreate,
    incidents = [],
    total = 0,
}) => {
    // Don't display empty state if incidents exist
    if (total > 0 || incidents.length > 0) {
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.12] bg-[#090b0f] px-5 py-16 text-center">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-400/10 bg-red-400/[0.08]">
                <ShieldAlert
                    size={30}
                    className="text-red-400"
                />
            </div>

            <h3 className="text-lg font-semibold text-white">
                No incidents reported yet
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
                Keep track of application issues, monitor their severity
                and manage incident resolution from one place.
            </p>

            <button
                type="button"
                onClick={onCreate}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300"
            >
                <Plus size={17} />
                Report First Incident
            </button>

            <div className="mt-6 flex items-center gap-2 text-xs text-zinc-600">
                <AlertTriangle size={13} />
                <span>
                    Stay ahead of issues before they impact users.
                </span>
            </div>
        </div>
    );
};

export default IncidentEmptyState;