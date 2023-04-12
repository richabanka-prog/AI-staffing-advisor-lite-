import Highcharts from 'highcharts'
import HSMap from "highcharts/modules/map";
import Heat from "highcharts/modules/heatmap";

import { formatNumber } from '../../utils/helpers';

HSMap(Highcharts);
Heat(Highcharts)

const colors = ['#5C6BC0', '#64B4F6', '#4DCFE1', '#7FC485', '#9FA6B2']

export const constructSourcesChart = (data) => {
    const spends = data?.reduce((acc, item) => {
        const publisher = item['view_tracking_event.Publisher'].value;
        if (!Object.hasOwn(acc, publisher)) {
            acc[publisher] = 0;
        }
        acc[publisher] += item['view_tracking_event.Spend'].value
        return acc;
    }, {});

    return {
        chart: {
            type: 'pie',
            height: 300,
            spacing: [32, 32, 0, 32]
        },
        credits: {
            enabled: false
        },
        title: {
            text: '',
        },
        tooltip: {
            useHTML: true,
            width: 200,
            formatter: function () {
                return this.key + ':<span>' + formatNumber(this.y) + '</span>'
            }
        },
        accessibility: {
            point: {
                valueSuffix: '%'
            }
        },
        plotOptions: {
            pie: {
                allowPointSelect: true,
                cursor: 'pointer',
                dataLabels: {
                    useHTML: true,
                    formatter: function () {
                        return `<span style='font-weight: 400, font-size:1.8rem, color: #252F3F'>` + this.key + `</span>`
                    },
                }
            }
        },
        series: [{
            name: 'Publishers',
            colorByPoint: true,
            data: Object.keys(spends).map((s, i) => ({
                name: s,
                y: spends[s],
                color: colors[i]
            }))
        }]
    }
}

const parseDemographicData = (data) => {
    const countryState = new Map();
    data.forEach(item => {
        const country = item['loc_normalisation.joveo_country'].value;
        const state = item['loc_normalisation.joveo_state'].value;
        if (!countryState.has(country)) {
            countryState.set(country, new Set())
        }
        countryState.set(country, countryState.get(country).add(state))
    })
}

export const getCountries = (data) => {
    const countryList = new Set()
    if (!data?.length) {
        return []
    }
    data.forEach((item) => {
        const country = item['loc_normalisation.joveo_country'].value;
        if (!!country) {
            countryList.add(country)
        }
    })
    return [...countryList].map((item, i) => ({ id: i, value: item }));
}

const parseDataForCountry = (data, mapData, country) => {
    const geometries = mapData.objects.default.geometries;
    return data.filter(item => item['loc_normalisation.joveo_country'].value === country).map(item => {
        const stateObj = geometries.find((i) => i.properties['woe-name'] === item['loc_normalisation.joveo_state'].value);
        if (stateObj) {
            return {
                name: item['loc_normalisation.joveo_state'].value,
                code: geometries.find((i) => i.properties['woe-name'] === item['loc_normalisation.joveo_state'].value).properties['hc-key'],
                value: item['view_tracking_event.Spend'].value
            }
        }
        console.log('state error', item['loc_normalisation.joveo_state'].value)
        return {}
    })
}

export const constructDemographicChart = async (data, country) => {
    if (!country) {
        return null;
    }
    const mapData = await fetch(
        'https://code.highcharts.com/mapdata/countries/us/us-all.topo.json'
    ).then(response => response.json())

    const demographicData = parseDataForCountry(data, mapData, country);


    // const data = await fetch(
    //     'https://cdn.jsdelivr.net/gh/highcharts/highcharts@c116b6fa6948448/samples/data/us-counties-unemployment.json'
    // ).then(res => res.json())

    // mapData.objects.default.geometries.forEach(g => {
    //     const properties = g.properties;
    //     if (properties['hc-key']) {
    //         properties.name = properties.name + ', ' +
    //             properties['hc-key'].substr(3, 2).toUpperCase();
    //     }
    // });

    return {
        chart: {
            map: mapData,
            height: 300,
            spacing: [32, 32, 0, 32]
        },
        credits: {
            enabled: false
        },
        title: {
            text: ''
        },

        accessibility: {
            description: 'Demo showing a spends per state'
        },

        legend: {
            enabled: false
        },

        mapNavigation: {
            enabled: true,
            enableButtons: false
        },

        colorAxis: {
            min: 0,
            max: 25,
            tickInterval: 5,
            stops: [[0, '#E8E8E8'], [0.25, '#CED5FF'], [0.50, '#9FAEFF'], [0.75, '#6C7FEE'], [1, '#485ABB']],
            labels: {
                format: '{value}%'
            }
        },

        plotOptions: {
            mapline: {
                showInLegend: false,
                enableMouseTracking: false
            }
        },

        series: [{
            data: demographicData,
            joinBy: ['hc-key', 'code'],
            name: 'Spend per state',
            tooltip: {
                valueSuffix: '%'
            },
            borderWidth: 0.5,
            states: {
                hover: {
                    color: '#a4edba'
                }
            },
            shadow: false,
            accessibility: {
                enabled: false
            }
        }, {
            type: 'mapline',
            name: 'State borders',
            color: 'white',
            shadow: false,
            borderWidth: 2,
            accessibility: {
                enabled: false
            }
        }]
    }
}

function getPointCategoryName(point, dimension) {
    var series = point.series,
        isY = dimension === 'y',
        axis = series[isY ? 'yAxis' : 'xAxis'];
    return axis.categories[point[isY ? 'y' : 'x']];
}

const TIME_SLOTS = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'];
const DAY_SLOTS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const parseTimeChartData = (data) => {
    const timeSlots = [];
    DAY_SLOTS.forEach((_, di) => {
        TIME_SLOTS.forEach((_, ti) => {
            timeSlots.push([di, ti, 0]);
        });
    });
    data.forEach((item) => {
        const timeStart = item['view_tracking_event.time_split'].value.split(' - ')[0];
        const timeIndex = TIME_SLOTS.findIndex((slot) => slot === timeStart);
        const day = item['view_tracking_event.day_of_week'].value;
        const dayIndex = DAY_SLOTS.findIndex((slot) => slot === day);
        const spend = item['view_tracking_event.Spend'].value;
        const slotIndex = (dayIndex * TIME_SLOTS.length) + timeIndex;
        timeSlots[slotIndex][2] += spend
    });
    return timeSlots;
}

export const constructTimeChart = (data) => {
    const timeSlots = parseTimeChartData(data);

    return {

        chart: {
            type: 'heatmap',
            plotBorderWidth: 0,
            height: 300,
            spacing: [32, 32, 0, 32]
        },
        credits: {
            enabled: false,
        },
        title: {
            text: ''
        },

        xAxis: {
            categories: DAY_SLOTS,
        },

        yAxis: {
            title: null,
            categories: TIME_SLOTS,
            reversed: true
        },

        accessibility: {
            enabled: false,
        },

        colorAxis: {
            min: 0,
            minColor: '#E8E8E8',
            maxColor: '#485ABB'
        },

        legend: {
            enabled: false
        },

        tooltip: {
            formatter: function () {
                return '<b>' + getPointCategoryName(this.point, 'x') + '</b> at <br><b>' +
                    getPointCategoryName(this.point, 'y') + '</b> : <b>' + formatNumber(this.point.value) + '</b>';
            }
        },

        series: [{
            name: 'Spend during days',
            borderWidth: 5,
            color: 'white',
            // data: [
            //     [0, 0, 10], [0, 1, 19], [0, 2, 8], [0, 3, 24], [0, 4, 67], [0, 5, 34], [0, 6, 98], [0, 7, 12], [0, 8, 45],
            //     [1, 0, 92], [1, 1, 58], [1, 2, 78], [1, 3, 117], [1, 4, 48], [1, 5, 34], [1, 6, 98], [1, 7, 12], [1, 8, 45],
            //     [2, 0, 35], [2, 1, 15], [2, 2, 123], [2, 3, 64], [2, 4, 52], [2, 5, 34], [2, 6, 98], [2, 7, 12], [2, 8, 45],
            //     [3, 0, 72], [3, 1, 132], [3, 2, 114], [3, 3, 19], [3, 4, 16], [3, 5, 34], [3, 6, 98], [3, 7, 12], [3, 8, 45],
            //     [4, 0, 38], [4, 1, 5], [4, 2, 8], [4, 3, 117], [4, 4, 115], [4, 5, 34], [4, 6, 98], [4, 7, 12], [4, 8, 45],
            //     [5, 0, 88], [5, 1, 32], [5, 2, 12], [5, 3, 6], [5, 4, 120], [5, 5, 34], [5, 6, 98], [5, 7, 12], [5, 8, 45],
            //     [6, 0, 13], [6, 1, 44], [6, 2, 88], [6, 3, 98], [6, 4, 96], [6, 5, 34], [6, 6, 98], [6, 7, 12], [6, 8, 45],
            // ],
            data: timeSlots,
            dataLabels: {
                enabled: false,
            }
        }],
    }
}
