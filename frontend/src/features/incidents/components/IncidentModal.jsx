import { useEffect, useState } from "react";
import {
    X,
    ShieldAlert,
    LoaderCircle,
    AlertCircle,
} from "lucide-react";

const initialForm = {
    project: "",
    title: "",
    description: "",
    severity: "low",
    status: "open",
};

const IncidentModal = ({
    isOpen,
    onClose,
    onSubmit,
    projects = [],
    incident = null,
    isSubmitting = false,
}) => {
    const isEditing = Boolean(incident);

    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;

        if (incident) {
            setForm({
                project: incident.project?._id || incident.project || "",
                title: incident.title || "",
                description: incident.description || "",
                severity: incident.severity || "low",
                status: incident.status || "open",
            });
        } else {
            setForm(initialForm);
        }

        setError("");
    }, [isOpen, incident]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!isEditing && !form.project) {
            setError("Please select a project.");
            return;
        }

        if (!form.title.trim()) {
            setError("Incident title is required.");
            return;
        }

        if (!form.description.trim()) {
            setError("Incident description is required.");
            return;
        }

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            severity: form.severity,
        };

        if (isEditing) {
            payload.status = form.status;
        } else {
            payload.project = form.project;
        }

        try {
            await onSubmit(payload);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to save incident. Please try again."
            );
        }
    };

    const inputClass =
        "w-full rounded-lg border border-white/[0.08] bg-[#0d1015] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400/40 focus:ring-2 focus:ring-emerald-400/10 disabled:cursor-not-allowed disabled:opacity-50";

    const labelClass =
        "mb-2 block text-sm font-medium text-zinc-300";

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !isSubmitting) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="incident-modal-title"
                className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.09] bg-[#11141a] shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-400/10">
                            <ShieldAlert
                                size={20}
                                className="text-red-400"
                            />
                        </div>

                        <div>
                            <h2
                                id="incident-modal-title"
                                className="font-semibold text-white"
                            >
                                {isEditing ? "Update Incident" : "Report Incident"}
                            </h2>

                            <p className="mt-1 text-xs text-zinc-500">
                                {isEditing
                                    ? "Update incident details and status."
                                    : "Report and track an application issue."}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-white disabled:opacity-40"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div className="max-h-[65vh] space-y-5 overflow-y-auto px-5 py-5 sm:px-6">

                        {error && (
                            <div
                                role="alert"
                                className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/[0.06] p-3 text-sm text-red-400"
                            >
                                <AlertCircle
                                    size={17}
                                    className="mt-0.5 shrink-0"
                                />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Project */}
                        {!isEditing && (
                            <div>
                                <label
                                    htmlFor="incident-project"
                                    className={labelClass}
                                >
                                    Project <span className="text-red-400">*</span>
                                </label>

                                <select
                                    id="incident-project"
                                    name="project"
                                    value={form.project}
                                    onChange={handleChange}
                                    className={inputClass}
                                    disabled={isSubmitting}
                                    required
                                >
                                    <option value="" disabled>
                                        Select a project
                                    </option>

                                    {projects.map((project) => (
                                        <option
                                            key={project._id}
                                            value={project._id}
                                        >
                                            {project.name}
                                        </option>
                                    ))}
                                </select>

                                {projects.length === 0 && (
                                    <p className="mt-2 text-xs text-yellow-400">
                                        Create a project before reporting an incident.
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Title */}
                        <div>
                            <label
                                htmlFor="incident-title"
                                className={labelClass}
                            >
                                Incident Title <span className="text-red-400">*</span>
                            </label>

                            <input
                                id="incident-title"
                                name="title"
                                type="text"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g. API server unavailable"
                                maxLength={150}
                                className={inputClass}
                                disabled={isSubmitting}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label
                                htmlFor="incident-description"
                                className={labelClass}
                            >
                                Description <span className="text-red-400">*</span>
                            </label>

                            <textarea
                                id="incident-description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe the issue, its impact and relevant details..."
                                rows={4}
                                maxLength={2000}
                                className={`${inputClass} resize-y`}
                                disabled={isSubmitting}
                                required
                            />

                            <p className="mt-1.5 text-right text-xs text-zinc-600">
                                {form.description.length}/2000
                            </p>
                        </div>

                        {/* Severity */}
                        <div>
                            <label
                                htmlFor="incident-severity"
                                className={labelClass}
                            >
                                Severity
                            </label>

                            <select
                                id="incident-severity"
                                name="severity"
                                value={form.severity}
                                onChange={handleChange}
                                className={inputClass}
                                disabled={isSubmitting}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="critical">Critical</option>
                            </select>
                        </div>

                        {/* Status - edit only */}
                        {isEditing && (
                            <div>
                                <label
                                    htmlFor="incident-status"
                                    className={labelClass}
                                >
                                    Incident Status
                                </label>

                                <select
                                    id="incident-status"
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className={inputClass}
                                    disabled={isSubmitting}
                                >
                                    <option value="open">Open</option>
                                    <option value="investigating">
                                        Investigating
                                    </option>
                                    <option value="resolved">Resolved</option>
                                </select>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="rounded-lg border border-white/[0.08] px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.05] disabled:opacity-40"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting || (!isEditing && projects.length === 0)}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSubmitting && (
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                            )}

                            {isSubmitting
                                ? "Saving..."
                                : isEditing
                                    ? "Save Changes"
                                    : "Report Incident"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default IncidentModal;