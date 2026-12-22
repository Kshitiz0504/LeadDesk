import { Navigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import useAuth from "../../hooks/useAuth.js";

export default function ProtectedRoute({ children }) {
    const { authenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50">

                <LoaderCircle
                    size={36}
                    className="animate-spin text-blue-600"
                />

                <p className="text-sm text-slate-500">
                    Verifying your session...
                </p>

            </div>
        );
    }

    if (!authenticated) {
        return (
            <Navigate
                to="/admin/login"
                replace
            />
        );
    }

    return children;
}