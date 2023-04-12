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
    // const parsedData = [];
    // data.forEach(d => {
    //     const tableEntry = [];
    //     for (const [key, value] of Object.entries(d)) {
    //         const keySplit = key.split('.')
    //         let displayKey = keySplit.length > 1 ? keySplit[keySplit.length - 1] : keySplit[0];
    //         if (displayKey.includes('_')) {
    //             displayKey.replace('_', ' ');
    //         }
    //         tableEntry.push({
    //             title: displayKey,
    //             value: (!!value.value && !isNaN(value.value)) ? formatNumber(value?.value) : value.value
    //         })
    //         parsedData.push(tableEntry)
    //     }
    // })
    // return parsedData;

    return data.map((d) => ({
        name: d['campaign_info.campaign_name'].value,
        budget: formatNumber(d['campaign_info.total_campaign_budget'].value),
        spend: formatNumber(d['view_combined_event.Spend'].value),
        clicks: formatNumber(d['view_combined_event.Clicks'].value),
        cpc: formatNumber(d['view_combined_event.CPC'].value),
        applies: formatNumber(d['view_combined_event.Applies'].value),
        cpa: formatNumber(d['view_combined_event.CPA'].value),
        cph: formatNumber(d['view_combined_event.CPH'].value),
        hires: formatNumber(d['view_combined_event.Hires'].value),
        status: d['campaign_info.campaign_status'].value,
        projectedSpend: formatNumber(d['projected_spend'].value)
    }))
}