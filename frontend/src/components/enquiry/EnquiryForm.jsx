import { useState } from "react";

import {
    ArrowRight,
    LoaderCircle,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import FormField from "../common/FormField.jsx";

import { BUDGET_OPTIONS } from "../../utils/constants.js";

import {
    enquirySchema,
} from "../../validators/lead.validator.js";

import {
    submitEnquiry,
} from "../../services/lead.service.js";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    message: "",
    website: "",
};

export default function EnquiryForm() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [serverError, setServerError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: undefined,
        }));

        setServerError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        setErrors({});
        setServerError("");

        const result = enquirySchema.safeParse(form);

        if (!result.success) {
            const fieldErrors = {};

            result.error.issues.forEach((issue) => {
                const field = issue.path[0];

                if (!fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }

        try {
            setLoading(true);

            await submitEnquiry(result.data);

            setSuccess(true);
            setForm(initialForm);
        } catch (error) {
            const response = error.response;

            if (response?.status === 429) {
                setServerError(
                    "Too many enquiries. Please try again later."
                );
            } else if (
                response?.status === 400 &&
                Array.isArray(response.data?.errors)
            ) {
                const fieldErrors = {};

                response.data.errors.forEach((item) => {
                    fieldErrors[item.field] = item.message;
                });

                setErrors(fieldErrors);

                setServerError(
                    "Please check the highlighted fields."
                );
            } else {
                setServerError(
                    "Unable to submit your enquiry. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const inputClass = (name) => `
        w-full rounded-lg border bg-white px-4 py-3
        text-sm text-slate-900 outline-none
        placeholder:text-slate-400 transition
        focus:ring-2
        disabled:bg-slate-50
        ${errors[name]
            ? "border-red-400 focus:ring-red-100"
            : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
        }
    `;

    const fieldProps = (name) => ({
        id: name,
        name,
        value: form[name],
        onChange: handleChange,
        disabled: loading,
        className: inputClass(name),
        "aria-invalid": Boolean(errors[name]),
        "aria-describedby": errors[name]
            ? `${name}-error`
            : undefined,
        required: true,
    });

    if (success) {
        return (
            <div
                role="status"
                className="py-16 text-center"
            >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
                    <CheckCircle2
                        size={42}
                        className="text-emerald-600"
                    />
                </div>

                <h2 className="text-2xl font-bold text-slate-900">
                    Enquiry received!
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
                    Thank you for sharing your requirements.
                    Your enquiry has been submitted successfully.
                </p>

                <button
                    onClick={() => setSuccess(false)}
                    className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Submit another enquiry
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
        >
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                    label="Full name"
                    name="name"
                    error={errors.name}
                    required
                >
                    <input
                        {...fieldProps("name")}
                        placeholder="Rahul Sharma"
                        autoComplete="name"
                        maxLength={100}
                    />
                </FormField>

                <FormField
                    label="Email address"
                    name="email"
                    error={errors.email}
                    required
                >
                    <input
                        {...fieldProps("email")}
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        maxLength={254}
                    />
                </FormField>

                <FormField
                    label="Phone number"
                    name="phone"
                    error={errors.phone}
                    required
                >
                    <input
                        {...fieldProps("phone")}
                        type="tel"
                        placeholder="9876543210"
                        autoComplete="tel-national"
                        maxLength={10}
                    />
                </FormField>

                <FormField
                    label="Company name"
                    name="company"
                    error={errors.company}
                    required
                >
                    <input
                        {...fieldProps("company")}
                        placeholder="Your organisation"
                        autoComplete="organization"
                        maxLength={150}
                    />
                </FormField>
            </div>

            <FormField
                label="Estimated budget"
                name="budget"
                error={errors.budget}
                required
            >
                <select {...fieldProps("budget")}>
                    <option value="">
                        Select your budget range
                    </option>

                    {BUDGET_OPTIONS.map((budget) => (
                        <option
                            key={budget}
                            value={budget}
                        >
                            {budget}
                        </option>
                    ))}
                </select>
            </FormField>

            <FormField
                label="Project requirements"
                name="message"
                error={errors.message}
                required
            >
                <textarea
                    {...fieldProps("message")}
                    rows={5}
                    maxLength={2000}
                    placeholder="Tell us about your project, goals and requirements..."
                    className={`${inputClass("message")} resize-y`}
                />

                <p className="text-right text-xs text-slate-400">
                    {form.message.length}/2000
                </p>
            </FormField>

            {/* Honeypot spam protection */}
            <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
            >
                <label htmlFor="website">
                    Leave this field empty
                </label>

                <input
                    id="website"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>

            {serverError && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                    <AlertCircle
                        size={18}
                        className="shrink-0"
                    />

                    {serverError}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
                {loading ? (
                    <>
                        <LoaderCircle
                            size={18}
                            className="animate-spin"
                        />
                        Submitting enquiry...
                    </>
                ) : (
                    <>
                        Submit enquiry
                        <ArrowRight size={18} />
                    </>
                )}
            </button>

            <p className="text-center text-xs leading-relaxed text-slate-500">
                Your information will be used to process
                and respond to your enquiry.
            </p>
        </form>
    );
}