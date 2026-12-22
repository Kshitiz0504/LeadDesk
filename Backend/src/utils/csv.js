const escapeCSV = (value) => {
    let text = String(value ?? "");

    // Prevent spreadsheet formula injection
    if (/^[\s]*[=+\-@]/.test(text) ||
        /^[\t\r\n]/.test(text)) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
};

export const generateLeadsCSV = (leads) => {
    const headers = [
        "Name",
        "Email",
        "Phone",
        "Company",
        "Budget",
        "Message",
        "Status",
        "Submission Count",
        "Created At",
        "Last Submitted At",
    ];

    const rows = leads.map((lead) => [
        lead.name,
        lead.email,
        lead.phone,
        lead.company,
        lead.budget,
        lead.message,
        lead.status,
        lead.submissionCount,
        new Date(lead.createdAt).toISOString(),
        new Date(lead.lastSubmittedAt).toISOString(),
    ]);

    return [
        headers.map(escapeCSV).join(","),
        ...rows.map((row) =>
            row.map(escapeCSV).join(",")
        ),
    ].join("\r\n");
};