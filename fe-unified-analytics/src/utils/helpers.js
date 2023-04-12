export const formatNumber = (num) => {
    return Intl.NumberFormat('en', { notation: 'compact' }).format(num.toFixed(2));
}
