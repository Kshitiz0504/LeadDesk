import { useState } from "react";

import {
    Link,
    Navigate,
    useNavigate,
} from "react-router-dom";

import {
    Layers3,
    ShieldCheck,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
    LoaderCircle,
    AlertCircle,
} from "lucide-react";

import useAuth from "../hooks/useAuth.js";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const { login, authenticated, loading } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (submitting) return;

        setError("");

        if (!password.trim()) {
            setError("Please enter your password.");
            return;
        }

        try {
            setSubmitting(true);

            await login(password);

            navigate("/admin/dashboard", {
                replace: true,
            });
        } catch (err) {
            const status = err.response?.status;

            if (status === 401) {
                setError("Incorrect admin password.");
            } else if (status === 429) {
                setError(
                    "Too many login attempts. Please try again later."
                );
            } else {
                setError(
                    "Unable to sign in. Please try again."
                );
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <LoaderCircle
                    className="animate-spin text-blue-600"
                    size={36}
                />
            </div>
        );
    }

    if (authenticated) {
        return (
            <Navigate
                to="/admin/dashboard"
                replace
            />
        );
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5 py-12">

            {/* Branding */}
            <Link
                to="/"
                className="mb-8 flex items-center gap-3"
            >
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                    <Layers3 size={26} />
                </div>

                <span className="text-2xl font-bold text-slate-900">
                    LeadDesk
                </span>
            </Link>

            {/* Login card */}
            <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <ShieldCheck size={32} />
                    </div>

                    <h1 className="text-2xl font-bold text-slate-900">
                        Admin Portal
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Sign in to manage your enquiries.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                >
                    <div className="space-y-2">

                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-slate-700"
                        >
                            Admin password
                        </label>

                        <div className="relative">

                            <Lock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value);
                                    setError("");
                                }}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                disabled={submitting}
                                required
                                className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                            <AlertCircle
                                size={18}
                                className="shrink-0"
                            />

                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                    >
                        {submitting ? (
                            <>
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin"
                                />
                                Signing in...
                            </>
                        ) : (
                            <>
                                Sign in
                                <ArrowRight size={18} />
                            </>
                        )}
                    </button>

                    <p className="text-center text-xs text-slate-400">
                        Restricted to authorised administrators.
                    </p>
                </form>
            </section>

            <Link
                to="/"
                className="mt-7 flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600"
            >
                <ArrowLeft size={16} />
                Back to enquiry page
            </Link>
        </main>
    );
}