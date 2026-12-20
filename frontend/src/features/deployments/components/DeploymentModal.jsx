import { useEffect, useState } from "react";
import { X, Rocket, Loader2 } from "lucide-react";

const initialForm = {
    project: "",
    version: "",
    environment: "development",
    status: "pending",
    notes: "",
};

const DeploymentModal = ({
    isOpen,
    onClose,
    onSubmit,
    projects = [],
    deployment = null,
    isSubmitting = false,
}) => {
    const isEditMode = Boolean(deployment);

    const [formData, setFormData] = useState(initialForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;

        if (deployment) {
            setFormData({
                project:
                    typeof deployment.project === "object"
                        ? deployment.project?._id || ""
                        : deployment.project || "",
                version: deployment.version || "",
                environment: deployment.environment || "development",
                status: deployment.status || "pending",
                notes: deployment.notes || "",
            });
        } else {
            setFormData(initialForm);
        }

        setError("");
    }, [isOpen, deployment]);

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape" && !isSubmitting) {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, isSubmitting, onClose]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!isEditMode && !formData.project) {
            setError("Please select a project.");
            return;
        }

        if (!isEditMode && !formData.version.trim()) {
            setError("Deployment version is required.");
            return;
        }

        const payload = isEditMode
            ? {
                status: formData.status,
                notes: formData.notes.trim(),
            }
            : {
                ...formData,
                version: formData.version.trim(),
                notes: formData.notes.trim(),
            };

        try {
            await onSubmit(payload);
            onClose();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    const inputClass =
        "w-full min-w-0 rounded-lg border border-white/[0.09] bg-[#090b0f] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/20 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/10";

    const labelClass =
        "mb-2 block text-sm font-medium text-zinc-300";

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(e) => {
                if (
                    e.target === e.currentTarget &&
                    !isSubmitting
                ) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="deployment-modal-title"
                className="my-auto flex max-h-[calc(100dvh-24px)] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#11141a] shadow-[0_25px_80px_rgba(0,0,0,0.7)] sm:max-h-[calc(100dvh-40px)] sm:rounded-2xl"
            >
                {/* Header */}

                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-4 sm:px-6 sm:py-5">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="shrink-0 rounded-xl border border-emerald-400/10 bg-emerald-400/10 p-2.5 text-emerald-400">
                            <Rocket size={20} />
                        </div>

                        <div className="min-w-0">
                            <h2
                                id="deployment-modal-title"
                                className="truncate text-base font-semibold text-white sm:text-lg"
                            >
                                {isEditMode
                                    ? "Update Deployment"
                                    : "Create Deployment"}
                            </h2>

                            <p className="mt-1 text-xs text-zinc-500">
                                {isEditMode
                                    ? "Update deployment status and notes."
                                    : "Configure a new project deployment."}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="shrink-0 rounded-lg p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-white disabled:opacity-50"
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="min-h-0 space-y-5 overflow-y-auto p-4 sm:p-6"
                >
                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-500/20 bg-red-500/[0.07] p-3 text-sm text-red-400"
                        >
                            {error}
                        </div>
                    )}

                    {!isEditMode && (
                        <>
                            {/* Project */}

                            <div>
                                <label
                                    htmlFor="deployment-project"
                                    className={labelClass}
                                >
                                    Project
                                </label>

                                <select
                                    id="deployment-project"
                                    name="project"
                                    value={formData.project}
                                    onChange={handleChange}
                                    required
                                    className={inputClass}
                                >
                                    <option value="">
                                        Select project
                                    </option>

                                    {projects.map((project) => (
                                        <option
                                            key={project._id}
                                            value={project._id}
                                            className="bg-[#090b0f] text-white"
                                        >
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Version */}

                            <div>
                                <label
                                    htmlFor="deployment-version"
                                    className={labelClass}
                                >
                                    Version
                                </label>

                                <input
                                    id="deployment-version"
                                    name="version"
                                    type="text"
                                    value={formData.version}
                                    onChange={handleChange}
                                    placeholder="e.g. v1.0.0"
                                    maxLength={100}
                                    required
                                    className={inputClass}
                                />
                            </div>

                            {/* Environment */}

                            <div>
                                <label
                                    htmlFor="deployment-environment"
                                    className={labelClass}
                                >
                                    Environment
                                </label>

                                <select
                                    id="deployment-environment"
                                    name="environment"
                                    value={formData.environment}
                                    onChange={handleChange}
                                    className={inputClass}
                                >
                                    <option value="development">
                                        Development
                                    </option>

                                    <option value="staging">
                                        Staging
                                    </option>

                                    <option value="production">
                                        Production
                                    </option>
                                </select>
                            </div>
                        </>
                    )}

                    {/* Deployment Status */}

                    <div>
                        <label
                            htmlFor="deployment-status"
                            className={labelClass}
                        >
                            Deployment Status
                        </label>

                        <select
                            id="deployment-status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="pending">Pending</option>
                            <option value="success">Successful</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>

                    {/* Notes */}

                    <div>
                        <label
                            htmlFor="deployment-notes"
                            className={labelClass}
                        >
                            Notes
                        </label>

                        <textarea
                            id="deployment-notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Add deployment details..."
                            maxLength={2000}
                            rows={4}
                            className={`${inputClass} min-h-[110px] resize-y`}
                        />

                        <p className="mt-1.5 text-right text-xs text-zinc-600">
                            {formData.notes.length}/2000
                        </p>
                    </div>

                    {/* Actions */}

                    <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white disabled:opacity-50 sm:w-auto sm:py-2.5"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#07120D] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:py-2.5"
                        >
                            {isSubmitting && (
                                <Loader2
                                    size={16}
                                    className="animate-spin"
                                />
                            )}

                            {isSubmitting
                                ? "Saving..."
                                : isEditMode
                                    ? "Update Deployment"
                                    : "Create Deployment"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DeploymentModal;