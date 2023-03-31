import Highcharts from 'highcharts'
import Map from "highcharts/modules/map";
import Heat from "highcharts/modules/heatmap";

Map(Highcharts);
Heat(Highcharts)


export const constructSourcesChart = (data) => {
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
                return this.key + ':<span>' + this.y + '</span>'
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
            name: 'Recruiters',
            colorByPoint: true,
            data: [
                {
                    name: 'Indeed',
                    y: data[0].Applies.value,
                    color: '#5C6BC0',
                },
                {
                    name: 'Monster',
                    y: data[1].Applies.value,
                    color: '#64B4F6',
                },
                {
                    name: 'ZipRecruiter',
                    y: data[2].Applies.value,
                    color: '#4DCFE1',
                },
                {
                    name: 'LinkedIn',
                    y: data[3].Applies.value,
                    color: '#7FC485',
                },
                {
                    name: 'Others',
                    y: data[4].Applies.value,
                    color: '#9FA6B2',
                },
            ]
        }]
    }
}

export const constructDemographicChart = async () => {

    const mapData = await fetch(
        'https://code.highcharts.com/mapdata/countries/us/us-all-all.topo.json'
    ).then(response => response.json())

    const data = await fetch(
        'https://cdn.jsdelivr.net/gh/highcharts/highcharts@c116b6fa6948448/samples/data/us-counties-unemployment.json'
    ).then(res => res.json())

    mapData.objects.default.geometries.forEach(g => {
        const properties = g.properties;
        if (properties['hc-key']) {
            properties.name = properties.name + ', ' +
                properties['hc-key'].substr(3, 2).toUpperCase();
        }
    });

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
            description: 'Demo showing a large dataset.'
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
            data: data,
            joinBy: ['hc-key', 'code'],
            name: 'Unemployment rate',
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

export const constructTimeChart = () => {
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
            categories: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        },

        yAxis: {
            title: null,
            categories: ['00:00', '03:00', '06:00', '09:00', '11:00', '14:00', '17:00', '20:00', '23:00'],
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
                    getPointCategoryName(this.point, 'y') + '</b> : <b>' + this.point.value + '</b>';
            }
        },

        series: [{
            name: 'Spend during days',
            borderWidth: 5,
            color: 'white',
            data: [
                [0, 0, 10], [0, 1, 19], [0, 2, 8], [0, 3, 24], [0, 4, 67], [0, 5, 34], [0, 6, 98], [0, 7, 12], [0, 8, 45],
                [1, 0, 92], [1, 1, 58], [1, 2, 78], [1, 3, 117], [1, 4, 48], [1, 5, 34], [1, 6, 98], [1, 7, 12], [1, 8, 45],
                [2, 0, 35], [2, 1, 15], [2, 2, 123], [2, 3, 64], [2, 4, 52], [2, 5, 34], [2, 6, 98], [2, 7, 12], [2, 8, 45],
                [3, 0, 72], [3, 1, 132], [3, 2, 114], [3, 3, 19], [3, 4, 16], [3, 5, 34], [3, 6, 98], [3, 7, 12], [3, 8, 45],
                [4, 0, 38], [4, 1, 5], [4, 2, 8], [4, 3, 117], [4, 4, 115], [4, 5, 34], [4, 6, 98], [4, 7, 12], [4, 8, 45],
                [5, 0, 88], [5, 1, 32], [5, 2, 12], [5, 3, 6], [5, 4, 120], [5, 5, 34], [5, 6, 98], [5, 7, 12], [5, 8, 45],
                [6, 0, 13], [6, 1, 44], [6, 2, 88], [6, 3, 98], [6, 4, 96], [6, 5, 34], [6, 6, 98], [6, 7, 12], [6, 8, 45],
                // [7, 0, 31], [7, 1, 1], [7, 2, 82], [7, 3, 32], [7, 4, 30],
                // [8, 0, 85], [8, 1, 97], [8, 2, 123], [8, 3, 64], [8, 4, 84],
                // [9, 0, 47], [9, 1, 114], [9, 2, 31], [9, 3, 48], [9, 4, 91]
            ],
            dataLabels: {
                enabled: false,
            }
        }],
    }
}