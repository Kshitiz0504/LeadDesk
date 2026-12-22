import {
    Users,
    Inbox,
    Phone,
    CheckCircle2,
    XCircle,
} from "lucide-react";

export default function DashboardStats({ stats }) {
    const cards = [
        {
            label: "Total leads",
            value: stats.total,
            icon: Users,
            style: "bg-blue-50 text-blue-600",
        },
        {
            label: "New leads",
            value: stats.new,
            icon: Inbox,
            style: "bg-indigo-50 text-indigo-600",
        },
        {
            label: "Contacted",
            value: stats.contacted,
            icon: Phone,
            style: "bg-amber-50 text-amber-600",
        },
        {
            label: "Qualified",
            value: stats.qualified,
            icon: CheckCircle2,
            style: "bg-emerald-50 text-emerald-600",
        },
        {
            label: "Lost",
            value: stats.lost,
            icon: XCircle,
            style: "bg-red-50 text-red-600",
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.label}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between gap-2">

                            <p className="text-sm font-medium text-slate-500">
                                {card.label}
                            </p>

                            <div className={`rounded-lg p-2.5 ${card.style}`}>
                                <Icon size={20} />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-bold text-slate-900">
                            {card.value ?? "—"}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}
