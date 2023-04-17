import { formatNumber } from '../../utils/helpers';


export const parseFunneData = (data) => {
    const parsedData = [];
    for (const [key, value] of Object.entries(data)) {
        const displayKey = key.split('.')[1];
        parsedData.push({
            title: displayKey,
            value: value.value
        })
    }
    return parsedData;
}

export const parseFunnelData = (data) => {
    const event = data[0];
    const clicks = event['view_combined_event.Clicks'].value;
    const apply_start = event['view_combined_event.Apply_Starts'].value;
    const applies = event['view_combined_event.Applies'].value;
    const hires = event['view_combined_event.Hires'].value;
    const cta = formatNumber(event['view_combined_event.CTA'].value);
    const ctas = formatNumber(event['view_combined_event.CTAS'].value);
    const ath = formatNumber(event['view_combined_event.ath'].value);

    return {
        stats: [
            { title: 'Clicks', value: formatNumber(clicks) },
            { title: 'Apply Starts', value: formatNumber(apply_start), stat: `${ctas}% CTAS` },
            { title: 'Applies', value: formatNumber(applies), stat: `${cta}% CTA` },
            { title: 'Hires', value: formatNumber(hires), stat: `${ath}% ATH` }
        ],
        parsedData: { clicks, apply_start, applies, hires }
    };
}

export const constructFunnelChart = (data) => {
    const { clicks, apply_start, applies, hires } = data;

    return {
        chart: {
            height: 200,
            margin: 0
        },
        title: {
            text: '',
        },
        xAxis: {
            visible: false,
            legend: {
                enabled: false
            }
        },
        yAxis: {
            visible: false,
            legend: {
                enabled: false
            }
        },
        legend: {
            enabled: false
        },
        tooltip: {
            useHTML: true,
            backgroundColor: "rgba(31, 31, 31, 0.9)",
            width: 80,
            formatter: function () {
                return (
                    "<div style='min-width: 3rem;font-size: 0.8rem;'><span style='color: rgb(194,194,194);'><b>" +
                    this.key +
                    "</b></span> <br><div style='display: flex; justify-content: space-between; color: rgba(255, 255, 255);font-style: normal;font-weight: 500;'>" +
                    formatNumber(this.y) +
                    "</span></div></div>"
                );
            },
        },
        credits: {
            enabled: false
        },
        plotOptions: {
            areaspline: {
                marker: {
                    enabled: false
                },
            },
        },
        series: [
            {
                type: 'areaspline',
                fillColor: 'rgba(79, 91, 192, 0.15)',
                color: '#ffffff',
                enableMouseTracking: false,
                data: [clicks / 100, clicks / 100, clicks / 100, clicks / 100, clicks / 100],
            },
            {
                type: 'areaspline',
                data: [
                    {
                        y: clicks,
                        name: 'Clicks'
                    },
                    {
                        y: apply_start,
                        name: 'Applies Start'
                    },
                    {
                        y: applies,
                        name: 'Applies'
                    },
                    {
                        y: hires,
                        name: 'Hires'
                    },
                    {
                        y: hires,
                        name: 'Hires'
                    }
                ],
                zoneAxis: 'x',
                zones: [
                    {
                        value: 1,
                        color: '#4f5bc0'
                    },
                    {
                        value: 2,
                        color: '#64acf2'
                    },
                    {
                        value: 3,
                        color: '#57c2df'
                    },
                    {
                        color: '#86b98f'
                    }
                ]
            },
        ]
    }
}