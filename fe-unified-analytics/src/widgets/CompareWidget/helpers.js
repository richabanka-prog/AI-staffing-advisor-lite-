export const parseData = (data) => {
    return data.map((d) => ({
        date: d['view_combined_event.date'].value,
        spend: d['sponsored_job_count.sponsored_jobs_count'].value,
        jobs: d['view_combined_event.Spend'].value,
        clicks: d['view_combined_event.Clicks'].value,
        cta: d['view_combined_event.CTA'].value,
        applies: d['view_combined_event.Applies'].value,
    }))
}


const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
}

const getFormattedSpend = (amount) => {
    if (amount === 0) return "0";
    const formatter = Intl.NumberFormat("en", { notation: "compact" });
    const formattedSpend = formatter.format(amount);
    return formattedSpend;
};

export const constructChart = (data, x, y, valueKey1, valueKey2) => {
    return {
        chart: {
            height: 240,
        },
        credits: {
            enabled: false
        },
        title: {
            text: ''
        },
        tooltip: {
            useHTML: true,
            backgroundColor: "rgba(31, 31, 31, 0.9)",
            width: 130,
            formatter: function () {
                const formattedDate = formatDate(this.x);
                const formattedSpend = getFormattedSpend(this.y);
                return (
                    "<div style='width: 10rem;font-size: 0.75rem;'><span style='color: rgb(194,194,194);'><b>" +
                    formattedDate +
                    "</b></span> <br><div style='display: flex; justify-content: space-between; color: rgba(255, 255, 255);font-style: normal;font-weight: 500;'><span>Spend</span><span>$" +
                    formattedSpend +
                    "</span></div></div>"
                );
            },
        },
        xAxis: [{
            type: 'datetime',
            labels: {
                formatter: function () {
                    return new Date(this.value).getDate()
                }
            }
        }],
        yAxis: [{
            labels: {
                style: {
                    color: '#777777'
                }
            },
            title: {
                enabled: false,
            }
        }, {
            title: {
                enabled: false
            },
            labels: {
                style: {
                    color: '#777777'
                }
            },
            opposite: true
        }],
        legend: {
            enabled: false
        },
        series: [
            {
                name: x,
                type: 'column',
                color: '#96A0FF',
                yAxis: 1,
                borderRadiusTopLeft: '20px',
                borderRadiusTopRight: '20px',
                data: data.map((spend) => ({ x: Date.parse(spend['view_combined_event.date'].value), y: spend[valueKey1].value })),
            },
            {
                name: y,
                type: 'spline',
                color: '#525DC2',
                data: data.map((job) => ({ x: Date.parse(job['view_combined_event.date'].value), y: job[valueKey2].value })),
            }
        ],
        plotOptions: {
            series: {
                lineWidth: 3,
                pointWidth: 20,
                states: {
                    inactive: {
                        opacity: 1,
                    },
                },
            },
            column: {
                borderRadius: 4
            }
        },
    }
}
