import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({
    page = 1,
    pages = 0,
    total = 0,
    limit = 5,
    onPageChange,
    isFetching = false,
}) => {
    const currentPage = Number(page);
    const totalPages = Number(pages);
    const totalRecords = Number(total);

    if (totalPages <= 1) return null;

    const start = (currentPage - 1) * limit + 1;
    const end = Math.min(currentPage * limit, totalRecords);

    return (
        <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-500">
                Showing{" "}
                <span className="font-medium text-zinc-300">
                    {start}-{end}
                </span>{" "}
                of{" "}
                <span className="font-medium text-zinc-300">
                    {totalRecords}
                </span>{" "}
                records
            </p>

            <div className="flex items-center gap-2">
                <button
                    type="button"
                    disabled={currentPage <= 1 || isFetching}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/5 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-30"
                >
                    <ChevronLeft size={15} />
                    Previous
                </button>

                <div className="flex h-8 min-w-16 items-center justify-center rounded-lg bg-white/[0.05] px-3 text-xs font-medium text-white">
                    {currentPage} / {totalPages}
                </div>

                <button
                    type="button"
                    disabled={currentPage >= totalPages || isFetching}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-emerald-400/30 hover:bg-emerald-400/5 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-30"
                >
                    Next
                    <ChevronRight size={15} />
                </button>
            </div>
        </div>
    );
};

export default Pagination;