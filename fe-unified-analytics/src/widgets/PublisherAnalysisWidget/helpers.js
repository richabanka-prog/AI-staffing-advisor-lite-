import React from 'react'
import { formatNumber } from '../../utils/helpers';
import { Circle } from './styles';
const colors = ['#64B4F6', '#5C6BC0', '#4DCFE1', '#7FC485', '#9FA6B2', '#96A0FF']

export const parseData = (data) => {
    const publisherData = [];
    data.forEach(pub => {
        publisherData.push({
            name: pub['publisher_name.name'].value,
            clicks: pub['view_combined_event.Clicks'].value,
            applies: pub['view_combined_event.Applies'].value,
            spend: pub['view_combined_event.Spend'].value,
            cpc: pub['view_combined_event.CPC'].value,
            cta: pub['view_combined_event.CTA'].value,
            cpa: pub['view_combined_event.CPA'].value
        })
    });
    return publisherData;
}

export const getLegends = (data) => {
    return data.map((pub, i) => ({
        name: pub.name,
        color: colors[i]
    }));
}

export const generateCircles = (data) => {
    return data.sort((a, b) => a['view_combined_event.CPA'].value - b['view_combined_event.CPA'].value).map((item, index) => (
        <Circle text={formatNumber(item['view_combined_event.CPA'].value)} style={{ height: `${(index + 1) * 50}px`, width: `${(index + 1) * 50}px` }} />
    ))
}

export const constructChart = (data) => {
    return {
        chart: {
            type: 'variablepie',
            height: 300,
            width: 300
        },
        credits: {
            enabled: false
        },
        title: {
            text: '',
        },
        tooltip: {
            useHTML: true,
            backgroundColor: "rgba(31, 31, 31, 0.9)",
            formatter: function () {
                return (
                    "<div style='display: flex; justify-content: space-between; color: rgba(255, 255, 255);font-style: normal;font-weight: 500;'><span>" +
                    this.key + "</span><span>&nbsp;" +
                    this.y +
                    "</span></div></div>"
                );
            },
        },
        labels: {
            enabled: false
        },
        plotOptions: {
            variablepie: {
                allowPointSelect: true,
                cursor: 'pointer',
                dataLabels: {
                    enabled: false
                },
                slicedOffset: 5,
                // pie: {
                startAngle: 120
                // }
            },
        },
        series: [{
            zMin: 0,
            name: 'Publishers',
            borderWidth: 5,
            data: data.map((pub, i) => ({
                name: pub.name,
                y: pub.applies,
                z: zs[Math.floor(Math.random() * 5)],
                color: colors[i]
            }))
        }]
    }
}

const zs = [92, 119, 121, 136, 200];