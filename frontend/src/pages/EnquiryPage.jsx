import { Link } from "react-router-dom";

import {
    Layers3,
    ArrowUpRight,
    ShieldCheck,
    MessageSquare,
    ClipboardCheck,
} from "lucide-react";

import EnquiryForm from "../components/enquiry/EnquiryForm.jsx";

const features = [
    {
        icon: ShieldCheck,
        title: "Secure submissions",
        description:
            "Your enquiry is handled through a protected submission process.",
    },
    {
        icon: MessageSquare,
        title: "Personalised communication",
        description:
            "Share your specific requirements and project goals.",
    },
    {
        icon: ClipboardCheck,
        title: "Streamlined enquiry process",
        description:
            "A simple way to communicate your business needs.",
    },
];

export default function EnquiryPage() {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50">

            {/* Navigation */}
            <header className="border-b border-slate-200 bg-white">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <div className="rounded-xl bg-blue-600 p-2.5 text-white">
                            <Layers3 size={24} />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            LeadDesk
                        </span>
                    </Link>

                    <Link
                        to="/admin/login"
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:text-blue-600"
                    >
                        Admin Portal
                        <ArrowUpRight size={15} />
                    </Link>
                </nav>
            </header>

            {/* Main content */}
            <main className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-20">

                {/* Left section */}
                <section>
                    <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold tracking-wide text-blue-700">
                        LET'S WORK TOGETHER
                    </span>

                    <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                        Great projects start with a
                        <span className="text-blue-600">
                            {" "}conversation.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-500 sm:text-lg">
                        Tell us about your requirements,
                        business objectives and project ideas.
                        Take the first step towards bringing
                        your vision to life.
                    </p>

                    <div className="mt-10 space-y-6">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="flex items-start gap-4"
                                >
                                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-blue-600">
                                        <Icon size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Right section */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8">

                    <div className="mb-8">
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                            Submit an enquiry
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Fill in the details below to get started.
                        </p>
                    </div>

                    <EnquiryForm />
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} LeadDesk.
                        All rights reserved.
                    </p>

                    <p>
                        Simple. Secure. Organised.
                    </p>
                </div>
            </footer>
        </div>
    );
}