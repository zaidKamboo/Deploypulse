import { useEffect, useState } from "react";
import { X, FolderPlus, LoaderCircle } from "lucide-react";

const initialForm = {
    name: "",
    description: "",
    repositoryUrl: "",
    environment: "development",
};

const ProjectModal = ({
    isOpen,
    onClose,
    onSubmit,
    project,
    isSubmitting,
}) => {
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return;

        setForm(
            project
                ? {
                    name: project.name || "",
                    description: project.description || "",
                    repositoryUrl: project.repositoryUrl || "",
                    environment: project.environment || "development",
                }
                : initialForm
        );

        setError("");
    }, [isOpen, project]);

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape" && !isSubmitting) {
                onClose();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, isSubmitting, onClose]);

    if (!isOpen) return null;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!form.name.trim()) {
            setError("Project name is required.");
            return;
        }

        if (form.repositoryUrl.trim()) {
            try {
                const url = new URL(form.repositoryUrl.trim());

                if (!["http:", "https:"].includes(url.protocol)) {
                    throw new Error("Invalid protocol");
                }
            } catch {
                setError("Please enter a valid HTTP or HTTPS repository URL.");
                return;
            }
        }

        try {
            await onSubmit({
                name: form.name.trim(),
                description: form.description.trim(),
                repositoryUrl: form.repositoryUrl.trim(),
                environment: form.environment,
            });
        } catch {
            // Parent handles and displays the API error.
        }
    };

    const inputClass =
        "mt-2 w-full rounded-lg border border-white/[0.09] bg-[#0b0e13] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400/50";

    return (
        <div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isSubmitting) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                className="max-h-[90dvh] w-full overflow-y-auto rounded-t-2xl border border-white/[0.08] bg-[#11141a] p-5 shadow-2xl sm:max-w-lg sm:rounded-2xl sm:p-6"
            >
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-emerald-400/10 p-2.5 text-emerald-400">
                            <FolderPlus size={20} />
                        </div>

                        <div>
                            <h2
                                id="project-modal-title"
                                className="font-semibold text-white"
                            >
                                {project ? "Edit project" : "Create project"}
                            </h2>

                            <p className="mt-1 text-xs text-zinc-500">
                                Configure your project workspace
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        aria-label="Close modal"
                        className="rounded-lg p-2 text-zinc-500 hover:bg-white/[0.06] hover:text-white disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-sm text-zinc-300">
                        Project name *
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            maxLength={100}
                            required
                            autoFocus
                            placeholder="e.g. DeployPulse API"
                            className={inputClass}
                        />
                    </label>

                    <label className="block text-sm text-zinc-300">
                        Description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            maxLength={2000}
                            rows={3}
                            placeholder="What is this project about?"
                            className={`${inputClass} resize-y`}
                        />
                    </label>

                    <label className="block text-sm text-zinc-300">
                        Repository URL
                        <input
                            name="repositoryUrl"
                            type="url"
                            value={form.repositoryUrl}
                            onChange={handleChange}
                            maxLength={500}
                            placeholder="https://github.com/username/project"
                            className={inputClass}
                        />
                    </label>

                    <label className="block text-sm text-zinc-300">
                        Environment
                        <select
                            name="environment"
                            value={form.environment}
                            onChange={handleChange}
                            className={inputClass}
                        >
                            <option value="development">Development</option>
                            <option value="staging">Staging</option>
                            <option value="production">Production</option>
                        </select>
                    </label>

                    {error && (
                        <p role="alert" className="text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="rounded-lg border border-white/[0.1] px-4 py-2.5 text-sm text-zinc-300 hover:bg-white/[0.05] disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting && (
                                <LoaderCircle size={16} className="animate-spin" />
                            )}

                            {project ? "Save changes" : "Create project"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectModal;