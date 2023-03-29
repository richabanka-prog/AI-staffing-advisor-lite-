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
            name: 'Recruiters',
            borderWidth: 5,
            data: [
                {
                    name: 'Monster',
                    y: data[1].Applies.value,
                    z: 119,
                    color: '#64B4F6',
                    // sliced: true
                },
                {
                    name: 'Indeed',
                    y: data[0].Applies.value,
                    z: 92,
                    color: '#5C6BC0',
                    // sliced: true
                },

                {
                    name: 'ZipRecruiter',
                    y: data[2].Applies.value,
                    z: 121,
                    color: '#4DCFE1',
                    // sliced: true
                },
                {
                    name: 'LinkedIn',
                    y: data[3].Applies.value,
                    z: 136,
                    color: '#7FC485',
                    // sliced: true
                },
                {
                    name: 'Others',
                    y: data[4].Applies.value,
                    z: 200,
                    color: '#9FA6B2',
                    // sliced: true
                },
            ]
        }]
    }
}
