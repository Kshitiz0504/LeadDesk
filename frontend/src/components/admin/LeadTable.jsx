import {
    Eye,
    Inbox,
    LoaderCircle,
} from "lucide-react";

import StatusBadge from "./StatusBadge.jsx";

import { formatDate } from "../../utils/formatters.js";

export default function LeadTable({
    leads,
    loading,
    onView,
}) {
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 py-24">

                <LoaderCircle
                    size={32}
                    className="animate-spin text-blue-600"
                />

                <p className="text-sm text-slate-500">
                    Loading leads...
                </p>
            </div>
        );
    }

    if (!leads.length) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 py-24">

                <Inbox
                    size={44}
                    className="text-slate-300"
                />

                <h3 className="font-semibold text-slate-700">
                    No leads found
                </h3>

                <p className="text-sm text-slate-500">
                    Try changing your search or filters.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">

            <table className="w-full min-w-[950px] text-left text-sm">

                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">

                    <tr>
                        {[
                            "Customer",
                            "Phone",
                            "Company",
                            "Budget",
                            "Status",
                            "Submissions",
                            "Received",
                            "Action",
                        ].map((heading) => (
                            <th
                                key={heading}
                                className="px-5 py-4 font-semibold"
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                    {leads.map((lead) => (
                        <tr
                            key={lead._id}
                            className="transition hover:bg-slate-50"
                        >
                            <td className="px-5 py-4">
                                <p className="font-semibold text-slate-900">
                                    {lead.name}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    {lead.email}
                                </p>
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                                {lead.phone}
                            </td>

                            <td className="px-5 py-4 text-slate-600">
                                {lead.company || "—"}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-slate-700">
                                {lead.budget}
                            </td>

                            <td className="px-5 py-4">
                                <StatusBadge status={lead.status} />
                            </td>

                            <td className="px-5 py-4 text-slate-600">
                                {lead.submissionCount ?? 1}
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                                {formatDate(lead.createdAt)}
                            </td>

                            <td className="px-5 py-4">

                                <button
                                    onClick={() => onView(lead)}
                                    aria-label={`View ${lead.name}`}
                                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <Eye size={17} />
                                </button>

                            </td>
                        </tr>
                    ))}

                </tbody>
            </table>
        </div>
    );
}