import {
    FolderKanban,
    ExternalLink,
    MoreVertical,
    Pencil,
    Trash2,
    CalendarDays,
} from "lucide-react";

const environmentStyles = {
    development: "bg-blue-400/10 text-blue-400 border-blue-400/20",
    staging: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    production: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
};

const ProjectCard = ({ project, onEdit, onDelete }) => {
    const environment =
        environmentStyles[project.environment] ||
        "bg-zinc-400/10 text-zinc-400 border-zinc-400/20";

    const createdDate = new Date(project.createdAt).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );

    return (
        <article className="group min-w-0 rounded-xl border border-white/[0.07] bg-[#11141a] p-5 transition-colors hover:border-emerald-400/30">
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                        <FolderKanban size={21} />
                    </div>

                    <div className="min-w-0">
                        <h3 className="truncate font-semibold text-white">
                            {project.name}
                        </h3>

                        <span className="text-xs text-zinc-500">
                            Project workspace
                        </span>
                    </div>
                </div>

                <div className="relative flex shrink-0 gap-1">
                    <button
                        type="button"
                        onClick={() => onEdit(project)}
                        aria-label={`Edit ${project.name}`}
                        className="rounded-lg p-2 text-zinc-500 transition hover:bg-white/[0.06] hover:text-white"
                    >
                        <Pencil size={16} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(project)}
                        aria-label={`Delete ${project.name}`}
                        className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-400/10 hover:text-red-400"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            <p className="mt-5 min-h-10 text-sm leading-5 text-zinc-400">
                {project.description || "No project description provided."}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${environment}`}
                >
                    {project.environment}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                    <CalendarDays size={14} />
                    {createdDate}
                </span>
            </div>

            {project.repositoryUrl && (
                <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4 text-sm text-zinc-400 transition hover:text-emerald-400"
                >
                    <ExternalLink size={16} />
                    <span className="min-w-0 flex-1 truncate">
                        View repository
                    </span>
                    <ExternalLink size={14} />
                </a>
            )}
        </article>
    );
};

export default ProjectCard;