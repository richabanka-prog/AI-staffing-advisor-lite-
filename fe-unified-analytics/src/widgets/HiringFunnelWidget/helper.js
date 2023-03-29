export const parseFunnelData = (data) => {
    const { clicks, apply_start, applies, hires } = data[0];
    const CTAS = ((apply_start.value * 100) / clicks.value).toFixed(2);
    const CTA = ((applies.value * 100) / clicks.value).toFixed(2);
    const ATH = ((hires.value * 100) / hires.value).toFixed(2);
    return [
        { title: 'Clicks', value: clicks.value },
        { title: 'Apply Start', value: apply_start.value, stat: `${CTAS}% CTAS` },
        { title: 'Applies', value: applies.value, stat: `${CTA}% CTA` },
        { title: 'Hires', value: hires.value, stat: `${ATH}% ATH` }
    ];
}

export const constructFunnelChart = (data) => {
    const { clicks, apply_start, applies, hires } = data[0];

    return {
        chart: {
            height: 200,
            margin:0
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
            enabled: false
        },
        credits: {
            enabled: false
        },
        plotOptions: {
            areaspline: {
                marker: {
                    enabled: false
                }
            },
            series: {
                stacking: 'normal',
                enableMouseTracking: false
            }
        },
        series: [
            {
                type: 'areaspline',
                fillColor: 'rgba(79, 91, 192, 0.15)',
                color: '#ffffff',
                data: [5, 5, 5, 5, 5],
            },
            {
                type: 'areaspline',
                data: [clicks.value, apply_start.value, applies.value, hires.value, hires.value],
                zoneAxis: 'x',
                zones: [{
                    value: 1,
                    color: '#4f5bc0'
                }, {
                    value: 2,
                    color: '#64acf2'
                }, {
                    value: 3,
                    color: '#57c2df'
                }, {
                    color: '#86b98f'
                }]
            },
        ]
    }
}