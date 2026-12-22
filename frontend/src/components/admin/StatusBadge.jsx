import {
    STATUS_LABELS,
    STATUS_STYLES,
} from "../../utils/constants.js";

export default function StatusBadge({ status }) {
    return (
        <span
            className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${
                STATUS_STYLES[status] ||
                "bg-slate-50 text-slate-600 border-slate-200"
            }`}
        >
            {STATUS_LABELS[status] || status}
        </span>
    );
}