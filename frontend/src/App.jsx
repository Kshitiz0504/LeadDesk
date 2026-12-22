import {
    BrowserRouter,
    Routes,
    Route,
    Link,
} from "react-router-dom";

import AuthProvider from "./context/AuthProvider.jsx";

import ProtectedRoute from "./components/admin/ProtectedRoute.jsx";

import EnquiryPage from "./pages/EnquiryPage.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">

            <h1 className="text-6xl font-bold text-blue-600">
                404
            </h1>

            <p className="text-slate-500">
                Page not found
            </p>

            <Link
                to="/"
                className="rounded-lg bg-blue-600 px-5 py-3 text-white"
            >
                Return home
            </Link>

        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    <Route
                        path="/"
                        element={<EnquiryPage />}
                    />

                    <Route
                        path="/admin/login"
                        element={<AdminLogin />}
                    />

                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}