export const parseSpends = (spend) => {
    return spend.reduce((acc, item) => ({
        career: [...acc.career, item.career_site.value],
        organic: [...acc.organic, item.organic.value],
        paid: [...acc.paid, item.paid.value]
    }), { career: [], organic: [], paid: [] })
}

export const constructChartOptions = (data) => {
    return {
        chart: {
            type: 'areaspline',
            height:300
        },
        title: {
            text: '',
        },
        legend: {
            enabled: false
        },
        xAxis: {
            gridLineWidth: 1
        },
        yAxis: {
            title: '',
            opposite: true,
        },
        tooltip: {
            useHTML: true,
            backgroundColor: "rgba(31, 31, 31, 0.9)",
            width: 20,
            formatter: function () {
                return (
                    "<div style='width: 1rem;'><span style='color: rgb(194,194,194);'><b>" +
                    this.x + "&nbsp;" + this.y +
                    "</b></span> <br></div>"
                );
            },
        },
        credits: {
            enabled: false
        },
        series: [
            {
                name: 'Paid',
                color: '#7FC485',
                zoneAxis: 'x',
                zones: [
                    {
                        value: 2,
                        color: '#7FC485',
                    },
                    {
                        value: 3,
                        className: 'zone-3'
                    }
                ],
                data: data.paid
            },
            {
                name: 'Organic',
                color: '#4DCFE1',
                zoneAxis: 'x',
                zones: [
                    {
                        value: 2,
                        color: '#4DCFE1',
                    },
                    {
                        value: 3,
                        className: 'zone-2'
                    }
                ],
                data: data.organic
            },
            {
                name: 'Career Site',
                color: '#5C6BC0',
                zoneAxis: 'x',
                zones: [
                    {
                        value: 2,
                        color: '#5C6BC0',
                    },
                    {
                        value: 3,
                        className: 'zone-1'
                    }
                ],
                data: data.career
            },
        ]
    }
}