import { formatNumber } from '../../utils/helpers';

const colors = ['#7FC485', '#4DCFE1', '#5C6BC0', '#64B4F6', '#9FA6B2'];

export const parseSpends = (data) => {
    const publishers = Object.keys(data[0].cumulative_spend);
    const dates = data.map(d => d['view_combined_event.date']);
    return publishers.map((pub) => ({
        publisher: pub,
        color: colors[Math.floor(Math.random() * 5)],
        spends: dates.map((date) => ({
            date,
            spend: data.find((d) => d['view_combined_event.date'].value === date.value).cumulative_spend[pub].value
        }))
    }));
}

export const constructChartOptions = (data) => {
    return {
        chart: {
            type: 'areaspline',
            height: 300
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
            width: 200,
            formatter: function () {
                return (
                    "<div style='min-width: 3rem;'><span style='color: rgb(194,194,194);'><b>" +
                    this.x + "&nbsp;" + formatNumber(this.y) +
                    "</b></span> <br></div>"
                );
            },
        },
        credits: {
            enabled: false
        },
        series: data.map((d) => ({
            name: d.publisher,
            color: d.color,
            data: d.spends.map(spend => spend.spend)
        }))
        // {
        //         name: 'Other',
        //         color: '#7FC485',
        //         zoneAxis: 'x',
        //         zones: [
        //             {
        //                 value: 2,
        //                 color: '#7FC485',
        //             },
        //             {
        //                 value: 3,
        //                 className: 'zone-3'
        //             }
        //         ],
        //         data: data.other
        //     },
    }
}