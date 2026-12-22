import {
    Search,
    Download,
    RotateCcw,
    LoaderCircle,
} from "lucide-react";

import {
    BUDGET_OPTIONS,
    LEAD_STATUSES,
    STATUS_LABELS,
} from "../../utils/constants.js";

const inputClass =
    "rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function LeadFilters({
    filters,
    onChange,
    onReset,
    onExport,
    exporting,
}) {
    return (
        <div className="flex flex-wrap items-center gap-3">

            <div className="relative min-w-[220px] flex-1">

                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="search"
                    aria-label="Search leads"
                    value={filters.search}
                    onChange={(e) =>
                        onChange("search", e.target.value)
                    }
                    placeholder="Search leads..."
                    maxLength={100}
                    className={`${inputClass} w-full pl-10`}
                />
            </div>

            <select
                aria-label="Filter by budget"
                value={filters.budget}
                onChange={(e) =>
                    onChange("budget", e.target.value)
                }
                className={inputClass}
            >
                <option value="">All budgets</option>

                {BUDGET_OPTIONS.map((budget) => (
                    <option key={budget} value={budget}>
                        {budget}
                    </option>
                ))}
            </select>

            <select
                aria-label="Filter by status"
                value={filters.status}
                onChange={(e) =>
                    onChange("status", e.target.value)
                }
                className={inputClass}
            >
                <option value="">All statuses</option>

                {LEAD_STATUSES.map((status) => (
                    <option key={status} value={status}>
                        {STATUS_LABELS[status]}
                    </option>
                ))}
            </select>

            <button
                onClick={onReset}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-100"
            >
                <RotateCcw size={16} />
                Reset
            </button>

            <button
                onClick={onExport}
                disabled={exporting}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
            >
                {exporting ? (
                    <LoaderCircle
                        size={17}
                        className="animate-spin"
                    />
                ) : (
                    <Download size={17} />
                )}

                {exporting ? "Exporting..." : "Export CSV"}
            </button>
        </div>
    );
}