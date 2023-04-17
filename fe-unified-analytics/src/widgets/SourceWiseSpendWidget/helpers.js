import { renderToStaticMarkup } from 'react-dom/server';

import { formatNumber } from '../../utils/helpers';
import { getFormattedDate } from '../../helpers/commonHelper';
import { ChartTooltip } from '../../components/common';

const colors = ['#7FC485', '#4DCFE1', '#5C6BC0', '#64B4F6', '#9FA6B2'];

export const parseSpends = (data) => {
    const publishers = Object.keys(data[0].cumulative_spend);
    const dates = data.map(d => d['view_combined_event.date']);
    const parsedData = publishers.map((pub, i) => ({
        publisher: pub,
        color: colors[i],
        spends: dates.map((date) => ({
            date,
            spend: data.find((d) => d['view_combined_event.date'].value === date.value).cumulative_spend[pub].value
        }))
    }));
    const sortedData = parsedData.sort((a, b) => {

    })
    return parsedData;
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
            type: 'datetime',
            gridLineWidth: 1
        },
        yAxis: {
            title: '',
            opposite: true,
        },
        tooltip: {
            useHTML: true,
            backgroundColor: "rgba(31, 31, 31, 0.9)",
            formatter: function () {
                const name = this.series.name;
                const date = getFormattedDate(new Date(this.x));
                return renderToStaticMarkup(<ChartTooltip title={name} label={date} value={formatNumber(this.y)} />)
            },
        },
        credits: {
            enabled: false
        },
        series: data.map((d) => ({
            name: d.publisher,
            color: d.color,
            data: d.spends.map(spend => ({ y: spend.spend, x: Date.parse(spend.date.value) }))
        }))
    }
}