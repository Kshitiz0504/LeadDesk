const escapeRegex = (value) => {
    return value.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );
};

export const buildLeadFilter = ({
    search,
    budget,
    status,
}) => {
    const filter = {};

    if (search) {
        const regex = new RegExp(
            escapeRegex(search),
            "i"
        );

        filter.$or = [
            { name: regex },
            { email: regex },
            { phone: regex },
            { company: regex },
        ];
    }

    if (budget) {
        filter.budget = budget;
    }

    if (status) {
        filter.status = status;
    }

    return filter;
};