import {
    BrowserRouter,
    Routes,
    Route,
    Link,
} from "react-router-dom";

import EnquiryPage from "./pages/EnquiryPage.jsx";

function AdminPlaceholder() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h1 className="text-3xl font-bold">
                Admin Portal
            </h1>

            <p className="text-slate-500">
                Admin interface coming soon.
            </p>

            <Link
                to="/"
                className="text-blue-600 hover:underline"
            >
                Back to enquiry page
            </Link>
        </div>
    );
}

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
            <Routes>
                <Route
                    path="/"
                    element={<EnquiryPage />}
                />

                <Route
                    path="/admin/login"
                    element={<AdminPlaceholder />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />
            </Routes>
        </BrowserRouter>
    );
}