import React from 'react'
import { formatNumber } from '../../utils/helpers';
import { Circle } from './styles';
const colors = ['#64B4F6', '#5C6BC0', '#4DCFE1', '#7FC485', '#9FA6B2', '#96A0FF']

export const parseData = (data) => {
    const publisherData = [];
    if (data.length <= 5) {
        data.forEach(pub => {
            publisherData.push({
                name: pub['view_combined_event.final_publisher_name'].value,
                clicks: pub['view_combined_event.Clicks'].value,
                applies: pub['view_combined_event.Applies'].value,
                spend: pub['view_combined_event.Spend'].value,
                cpc: pub['view_combined_event.CPC'].value,
                cta: pub['view_combined_event.CTA'].value,
                cpa: pub['view_combined_event.CPA'].value
            })
        })
    } else {
        for (let i = 0; i < 4; i++) {
            publisherData.push({
                name: data[i]['view_combined_event.final_publisher_name'].value,
                clicks: data[i]['view_combined_event.Clicks'].value,
                applies: data[i]['view_combined_event.Applies'].value,
                spend: data[i]['view_combined_event.Spend'].value,
                cpc: data[i]['view_combined_event.CPC'].value,
                cta: data[i]['view_combined_event.CTA'].value,
                cpa: data[i]['view_combined_event.CPA'].value
            })
        }
        const entry = {
            name: 'Others',
            clicks: 0,
            applies: 0,
            spend: 0,
            cpc: 0,
            cta: 0,
            cpa: 0
        }
        for (let i = 4; i < data.length; i++) {
            entry.clicks += data[i]['view_combined_event.Clicks'].value;
            entry.applies += data[i]['view_combined_event.Applies'].value;
            entry.spend += data[i]['view_combined_event.Spend'].value;
            entry.cpc += data[i]['view_combined_event.CPC'].value;
            entry.cta += data[i]['view_combined_event.CTA'].value;
            entry.cpa += data[i]['view_combined_event.CPA'].value;
        }
        publisherData.push(entry)
    }
    return publisherData;
}

export const getLegends = (data) => {
    return data.map((pub, i) => ({
        name: pub.name,
        color: colors[i]
    }));
}

export const generateCircles = (data, y) => {
    return data.sort((a, b) => a[y] - b[y]).map((item, index) => (
        <Circle text={formatNumber(item[y])} style={{ height: `${(index + 1) * 50}px`, width: `${(index + 1) * 50}px` }} />
    ))
}

export const constructChart = (data, x) => {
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
                y: pub[x],
                z: zs[Math.floor(Math.random() * 5)],
                color: colors[i]
            }))
        }]
    }
}

const zs = [92, 119, 121, 136, 200];