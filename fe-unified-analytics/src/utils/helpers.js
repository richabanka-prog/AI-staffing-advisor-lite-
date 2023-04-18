export const formatNumber = (num) => {
    return Intl.NumberFormat('en', { notation: 'compact' }).format(num.toFixed(2));
}

export const getFormattedDate = (date) => {
    const formattedDay = new Date(date).toLocaleDateString(undefined, {
        day: "numeric",
    });
    const formattedMonth = new Date(date).toLocaleDateString(undefined, {
        month: "short",
    });
    const formattedYear = new Date(date).toLocaleDateString(undefined, {
        year: "numeric",
    });
    return formattedDay + " " + formattedMonth + ", " + formattedYear;
};

