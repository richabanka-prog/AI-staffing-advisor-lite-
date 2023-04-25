import { formatNumber } from '../../utils/helpers';

export const parseColumns = (data) => {
    const columns = [];
    for (const key of Object.keys(data[0])) {
        const keySplit = key.split('.')
        let displayKey = keySplit.length > 1 ? keySplit[keySplit.length - 1] : keySplit[0];
        if (displayKey.includes('_')) {
            displayKey = displayKey.replaceAll('_', ' ');
        }
        columns.push(displayKey)
    }
    return columns
}

export const parseMerticsData = (data) => {

    return data
        .filter(item => (item['status'].value === 'A' || item['status'].value === 'P') && (!!item['name'].value))
        .map((d) => ({
            name: d['name'].value || 'N/A',
            budget: d['budget'].value || 0,
            spend: d['view_combined_event.Spend'].value || 0,
            clicks: formatNumber(d['view_combined_event.Clicks'].value),
            cpc: formatNumber(d['view_combined_event.CPC'].value),
            applies: formatNumber(d['view_combined_event.Applies'].value),
            cpa: formatNumber(d['view_combined_event.CPA'].value),
            cph: formatNumber(d['view_combined_event.CPH'].value),
            hires: formatNumber(d['view_combined_event.Hires'].value),
            status: d['status'].value,
            projectedSpend: formatNumber(d['projected_spend'].value)
        }))
}