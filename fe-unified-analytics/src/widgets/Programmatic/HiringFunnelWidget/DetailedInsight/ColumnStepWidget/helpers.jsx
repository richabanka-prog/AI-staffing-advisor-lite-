const PARTIAL_DATA_COLORS = ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"];
const COMPLETE_DATA_COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
];

export const formatTimeFromSeconds = (seconds) => {
   if (!seconds || seconds === 0) return "0";
   
   const days = Math.floor(seconds / 86400);
   const hours = Math.floor((seconds % 86400) / 3600);
   const minutes = Math.floor((seconds % 3600) / 60);
   
   if (days > 0) {
     return `${days} day${days > 1 ? 's' : ''}`;
   } else if (hours > 0) {
     return `${hours}h`;
   } else if (minutes > 0) {
     return `${minutes} min${minutes > 1 ? 's' : ''}`;
   } else {
     return `${seconds}s`;
   }
 };

export const constructColumnStep = (data, config) => {
   if (!data || !config?.timeToFillKey) return null;
 
   const filteredData = data.filter(item => item[config.timeToFillKey] && item[config.timeToFillKey] > 0);
   
   if (filteredData.length === 0) return null;
 
   // Calculate cumulative time data for Gantt chart
   let cumulativeTime = 0;
   const ganttData = filteredData.map((item, index) => {
     const startTime = cumulativeTime;
     const duration = item[config.timeToFillKey];
     const endTime = cumulativeTime + duration;
     cumulativeTime = endTime;
 
     return {
       name: item[config.dataConfig.titleKey],
       low: startTime,
       high: endTime,
       duration: duration,
       color: data.length <= 4 
         ? PARTIAL_DATA_COLORS[index] || PARTIAL_DATA_COLORS[PARTIAL_DATA_COLORS.length - 1]
         : COMPLETE_DATA_COLORS[index] || COMPLETE_DATA_COLORS[COMPLETE_DATA_COLORS.length - 1]
     };
   });
 
   const maxTime = Math.max(...ganttData.map(item => item.high));
 
   return {
     chart: {
       type: 'columnrange',
       inverted: true,
       height: Math.max(ganttData.length * 30 + 80, 200),
       // margin: [20, 80, 60, 200],
     },
     title: {
       text: '',
     },
     xAxis: {
       categories: ganttData.map(item => item.name),
       labels: {
         style: {
           fontSize: '12px',
           color: '#7f7f7f'
         }
       },
       lineWidth: 0,
       tickWidth: 0
     },
     yAxis: {
       min: 0,
       max: maxTime,
       title: {
         text: 'Timeline',
         style: {
           fontSize: '12px',
           color: '#7f7f7f'
         }
       },
       labels: {
         formatter: function() {
           return formatTimeFromSeconds(this.value);
         },
         style: {
           fontSize: '11px',
           color: '#7f7f7f'
         }
       },
       gridLineWidth: 1,
       gridLineColor: '#f1f5f9',
       tickInterval: maxTime / 5
     },
     tooltip: {
       useHTML: true,
       followPointer: true,
       backgroundColor: "rgba(31, 31, 31, 0.9)",
       formatter: function () {
         const startTime = formatTimeFromSeconds(this.point.low);
         const endTime = formatTimeFromSeconds(this.point.high);
         const duration = formatTimeFromSeconds(this.point.high - this.point.low);
         
         return renderToStaticMarkup(
           <div style={{ color: 'white', fontSize: '12px', padding: '8px' }}>
             <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{this.point.name}</div>
             <div>Duration: {duration}</div>
             <div>Start: {startTime}</div>
             <div>End: {endTime}</div>
           </div>
         );
       },
     },
     legend: {
       enabled: false
     },
     credits: {
       enabled: false
     },
     plotOptions: {
       columnrange: {
        pointWidth: 15,
         dataLabels: {
           enabled: false,
         },
       }
     },
     series: [{
       name: 'Time taken',
       data: ganttData.map((item, index) => ({
         x: index,
         low: item.low,
         high: item.high,
         name: item.name,
         color: item.color
       })),
       showInLegend: false
     }]
   };
 };

 export const parseTimeData = (data, config) => {
   if (!data || !config?.timeToFillKey) return null;
   
   const filteredData = data.filter(item => item[config.timeToFillKey] && item[config.timeToFillKey] > 0);
   
   let cumulativeTime = 0;
   return filteredData.map(item => {
     const startTime = cumulativeTime;
     const duration = item[config.timeToFillKey];
     const endTime = cumulativeTime + duration;
     cumulativeTime = endTime;
 
     return {
       title: item[config.dataConfig.titleKey],
       startTime,
       endTime,
       duration,
       formattedDuration: formatTimeFromSeconds(duration),
       formattedStartTime: formatTimeFromSeconds(startTime),
       formattedEndTime: formatTimeFromSeconds(endTime)
     };
   });
 };