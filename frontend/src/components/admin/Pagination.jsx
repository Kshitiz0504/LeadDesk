import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

export default function Pagination({
    pagination,
    onPageChange,
    loading,
}) {
    const {
        page,
        limit,
        total,
        totalPages,
    } = pagination;

    const start = total === 0
        ? 0
        : (page - 1) * limit + 1;

    const end = Math.min(page * limit, total);

    return (
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-5 py-4">

            <p className="text-sm text-slate-500">
                Showing {start}–{end} of {total} leads
            </p>

            <div className="flex items-center gap-3">

                <button
                    disabled={loading || page <= 1}
                    onClick={() => onPageChange(page - 1)}
                    aria-label="Previous page"
                    className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 disabled:opacity-40"
                >
                    <ChevronLeft size={18} />
                </button>

                <span className="text-sm font-medium text-slate-600">
                    Page {page} of {Math.max(totalPages, 1)}
                </span>

                <button
                    disabled={
                        loading || page >= totalPages
                    }
                    onClick={() => onPageChange(page + 1)}
                    aria-label="Next page"
                    className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100 disabled:opacity-40"
                >
                    <ChevronRight size={18} />
                </button>

            </div>
        </div>
    );
}