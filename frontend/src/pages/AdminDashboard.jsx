import {
    useState,
    useEffect,
} from "react";

import {
    Link,
    useNavigate,
} from "react-router-dom";

import {
    Layers3,
    LogOut,
    RefreshCw,
    AlertCircle,
    CheckCircle2,
    ExternalLink,
} from "lucide-react";

import useAuth from "../hooks/useAuth.js";

import DashboardStats from "../components/admin/DashboardStats.jsx";
import LeadFilters from "../components/admin/LeadFilters.jsx";
import LeadTable from "../components/admin/LeadTable.jsx";
import LeadDetails from "../components/admin/LeadDetails.jsx";
import Pagination from "../components/admin/Pagination.jsx";

import {
    getLeads,
    updateLeadStatus,
    exportLeads,
} from "../services/admin.service.js";

import { downloadCSV } from "../utils/formatters.js";

const initialFilters = {
    search: "",
    budget: "",
    status: "",
};

const initialStats = {
    total: null,
    new: null,
    contacted: null,
    qualified: null,
    lost: null,
};

const buildParams = (filters) =>
    Object.fromEntries(
        Object.entries(filters).filter(
            ([, value]) => value !== ""
        )
    );

export default function AdminDashboard() {
    const { logout, expireSession } = useAuth();

    const navigate = useNavigate();

    const [leads, setLeads] = useState([]);
    const [stats, setStats] = useState(initialStats);
    const [filters, setFilters] = useState(initialFilters);

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });

    const [loading, setLoading] = useState(true);
    const [exporting, setExporting] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const [error, setError] = useState("");
    const [statsError, setStatsError] = useState("");
    const [success, setSuccess] = useState("");

    const [selectedLead, setSelectedLead] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    // Fetch leads whenever filters or page change
    useEffect(() => {
        let active = true;

        const timer = setTimeout(async () => {
            setLoading(true);
            setError("");

            try {
                const data = await getLeads({
                    ...buildParams(filters),
                    page,
                    limit: 10,
                });

                if (!active) return;

                if (
                    page > 1 &&
                    page > data.pagination.totalPages
                ) {
                    setPage(
                        Math.max(1, data.pagination.totalPages)
                    );
                    return;
                }

                setLeads(data.leads);
                setPagination(data.pagination);

            } catch (err) {
                if (!active) return;

                if (err.response?.status === 401) {
                    expireSession();
                } else {
                    setError("Unable to retrieve leads.");
                    setLeads([]);
                }
            } finally {
                if (active) setLoading(false);
            }
        }, 350);

        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [filters, page, refreshKey, expireSession]);

    // Fetch global lead statistics
    useEffect(() => {
        let active = true;

        const fetchStats = async () => {
            try {
                setStatsError("");

                const statuses = [
                    "new",
                    "contacted",
                    "qualified",
                    "lost",
                ];

                const [total, ...results] = await Promise.all([
                    getLeads({ limit: 1 }),

                    ...statuses.map((status) =>
                        getLeads({
                            status,
                            limit: 1,
                        })
                    ),
                ]);

                if (!active) return;

                setStats({
                    total: total.pagination.total,

                    ...Object.fromEntries(
                        statuses.map((status, index) => [
                            status,
                            results[index].pagination.total,
                        ])
                    ),
                });
            } catch (err) {
                if (!active) return;

                if (err.response?.status === 401) {
                    expireSession();
                } else {
                    setStatsError(
                        "Unable to refresh lead statistics."
                    );
                }
            }
        };

        fetchStats();

        return () => {
            active = false;
        };
    }, [refreshKey, expireSession]);

    // Automatically dismiss success messages
    useEffect(() => {
        if (!success) return;

        const timer = setTimeout(
            () => setSuccess(""),
            4000
        );

        return () => clearTimeout(timer);
    }, [success]);

    const handleFilterChange = (name, value) => {
        setFilters((previous) => ({
            ...previous,
            [name]: value,
        }));

        setPage(1);
    };

    const handleReset = () => {
        setFilters(initialFilters);
        setPage(1);
    };

    const handleRefresh = () => {
        setRefreshKey((previous) => previous + 1);
    };

    const handleUpdate = async (id, status) => {
        try {
            const data = await updateLeadStatus(id, status);

            setSelectedLead(data.lead);

            setLeads((previous) =>
                previous.map((lead) =>
                    lead._id === id ? data.lead : lead
                )
            );

            setSuccess("Lead status updated successfully.");

            handleRefresh();
        } catch (err) {
            if (err.response?.status === 401) {
                expireSession();
            }

            throw err;
        }
    };

    const handleExport = async () => {
        setExporting(true);
        setError("");

        try {
            const blob = await exportLeads(
                buildParams(filters)
            );

            downloadCSV(blob);

            setSuccess("CSV exported successfully.");
        } catch (err) {
            if (err.response?.status === 401) {
                expireSession();
            } else {
                setError("Unable to export leads.");
            }
        } finally {
            setExporting(false);
        }
    };

    const handleLogout = async () => {
        setLoggingOut(true);
        setError("");

        try {
            await logout();

            navigate("/admin/login", {
                replace: true,
            });
        } catch {
            setError("Logout failed. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Header */}
            <header className="border-b border-slate-200 bg-white">

                <nav className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-6 py-4">

                    <div className="flex items-center gap-3">

                        <div className="rounded-xl bg-blue-600 p-2.5 text-white">
                            <Layers3 size={24} />
                        </div>

                        <div>
                            <p className="text-xl font-bold text-slate-900">
                                LeadDesk
                            </p>

                            <p className="text-xs text-slate-400">
                                Admin workspace
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">

                        <Link
                            to="/"
                            className="hidden items-center gap-2 text-sm text-slate-500 hover:text-blue-600 sm:flex"
                        >
                            Public form
                            <ExternalLink size={14} />
                        </Link>

                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                            <LogOut size={16} />

                            {loggingOut ? "Signing out..." : "Logout"}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Dashboard */}
            <main className="mx-auto max-w-[1600px] space-y-7 px-5 py-8 lg:px-8">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                            Overview
                        </p>

                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                            Lead Management
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Monitor, manage and organise customer enquiries.
                        </p>
                    </div>

                    <button
                        onClick={handleRefresh}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />

                        Refresh
                    </button>
                </div>

                <DashboardStats stats={stats} />

                {statsError && (
                    <p role="alert" className="text-sm text-amber-700">
                        {statsError}
                    </p>
                )}

                {error && (
                    <div
                        role="alert"
                        className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        <AlertCircle size={19} />
                        {error}
                    </div>
                )}

                {success && (
                    <div
                        role="status"
                        className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
                    >
                        <CheckCircle2 size={19} />
                        {success}
                    </div>
                )}

                <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                    <div className="space-y-4 border-b border-slate-200 p-5">

                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">
                                All enquiries
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Search, filter and manage your leads.
                            </p>
                        </div>

                        <LeadFilters
                            filters={filters}
                            onChange={handleFilterChange}
                            onReset={handleReset}
                            onExport={handleExport}
                            exporting={exporting}
                        />
                    </div>

                    <LeadTable
                        leads={leads}
                        loading={loading}
                        onView={setSelectedLead}
                    />

                    <Pagination
                        pagination={pagination}
                        onPageChange={setPage}
                        loading={loading}
                    />
                </section>
            </main>

            {selectedLead && (
                <LeadDetails
                    key={selectedLead._id}
                    lead={selectedLead}
                    onClose={() => setSelectedLead(null)}
                    onUpdate={handleUpdate}
                />
            )}
        </div>
    );
}