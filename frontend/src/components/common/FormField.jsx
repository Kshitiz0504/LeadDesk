export default function FormField({
    label,
    name,
    error,
    required = false,
    children,
}) {
    return (
        <div className="space-y-1.5">
            <label
                htmlFor={name}
                className="block text-sm font-medium text-slate-700"
            >
                {label}

                {required && (
                    <span className="ml-1 text-red-500">
                        *
                    </span>
                )}
            </label>

            {children}

            {error && (
                <p
                    id={`${name}-error`}
                    role="alert"
                    className="text-xs text-red-600"
                >
                    {error}
                </p>
            )}
        </div>
    );
}