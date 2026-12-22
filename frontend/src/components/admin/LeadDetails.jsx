import { useState, useEffect, useRef } from "react";

import {
    X,
    LoaderCircle,
    Clock,
} from "lucide-react";

import StatusBadge from "./StatusBadge.jsx";

import {
    LEAD_STATUSES,
    STATUS_LABELS,
} from "../../utils/constants.js";

import { formatDate } from "../../utils/formatters.js";

export default function LeadDetails({
    lead,
    onClose,
    onUpdate,
}) {
    const [status, setStatus] = useState(lead.status);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => {
            if (dialog.open) dialog.close();
        };
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setError("");

        try {
            await onUpdate(lead._id, status);
        } catch {
            setError("Unable to update status. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const details = [
        ["Email address", lead.email],
        ["Phone number", lead.phone],
        ["Company", lead.company],
        ["Budget", lead.budget],
        ["Submissions", lead.submissionCount ?? 1],
        ["Created at", formatDate(lead.createdAt)],
        ["Last submitted", formatDate(lead.lastSubmittedAt)],
    ];

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="lead-details-title"
            onCancel={(e) => {
                e.preventDefault();
                if (!saving) onClose();
            }}
            className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/50"
        >
            <header className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">

                <h2
                    id="lead-details-title"
                    className="text-xl font-bold"
                >
                    Lead details
                </h2>

                <button
                    onClick={onClose}
                    disabled={saving}
                    aria-label="Close details"
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                    <X size={22} />
                </button>
            </header>

            <div className="space-y-6 p-6">

                <div className="flex items-center justify-between gap-3">

                    <h3 className="text-2xl font-bold text-slate-900">
                        {lead.name}
                    </h3>

                    <StatusBadge status={lead.status} />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                    {details.map(([label, value]) => (
                        <div key={label}>

                            <p className="text-xs font-medium text-slate-500">
                                {label}
                            </p>

                            <p className="mt-1 break-words text-sm text-slate-800">
                                {value || "—"}
                            </p>
                        </div>
                    ))}
                </div>

                <div>
                    <h4 className="mb-2 font-semibold">
                        Project requirements
                    </h4>

                    <p className="whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
                        {lead.message}
                    </p>
                </div>

                <div className="border-t border-slate-200 pt-5">

                    <label
                        htmlFor="lead-status"
                        className="mb-3 block font-semibold"
                    >
                        Update status
                    </label>

                    <div className="flex flex-wrap gap-3">

                        <select
                            id="lead-status"
                            value={status}
                            disabled={saving}
                            onChange={(e) =>
                                setStatus(e.target.value)
                            }
                            className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm"
                        >
                            {LEAD_STATUSES.map((item) => (
                                <option key={item} value={item}>
                                    {STATUS_LABELS[item]}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleSave}
                            disabled={
                                saving || status === lead.status
                            }
                            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {saving && (
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                            )}

                            {saving ? "Saving..." : "Save status"}
                        </button>
                    </div>

                    {error && (
                        <p role="alert" className="mt-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}
                </div>

                <div className="border-t border-slate-200 pt-5">

                    <h4 className="mb-4 font-semibold">
                        Status history
                    </h4>

                    <div className="space-y-4">

                        {[...(lead.statusHistory || [])]
                            .reverse()
                            .map((item, index) => (
                                <div
                                    key={item._id || index}
                                    className="flex items-start gap-3"
                                >
                                    <div className="rounded-full bg-slate-100 p-2 text-slate-500">
                                        <Clock size={16} />
                                    </div>

                                    <div>
                                        <StatusBadge
                                            status={item.status}
                                        />

                                        <p className="mt-1 text-xs text-slate-500">
                                            {formatDate(item.changedAt)}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        {!lead.statusHistory?.length && (
                            <p className="text-sm text-slate-500">
                                No status history available.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </dialog>
    );
}