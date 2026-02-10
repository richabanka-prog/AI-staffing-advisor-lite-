import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../../utils/helpers";

export const BreadownByTableData = {
   title: "Breakdown by",
   filters: [
    {
      key: "Division",
      title: "Division",
    },
    {
      key: "Hospitals",
      title: "Hospitals",
    },
   ],
   columns: [
     { key: "Division", type: "textBold" },
     { key: "Hospitals", type: "number" },
     { key: "Ticket Progress", type: "progressBar" },
     { key: "Open", type: "chip" },
     { key: "In Progress", type: "chip" },
     { key: "Completed", type: "chip" },
     { key: "Overdue", type: "chip" },
     { key: "Total", type: "number" },
   ],
   rows: [
     ["Florida Nurses Career Fair", 25, "23%", 4, 3, 8, 5, 25],
     ["Midwest Healthcare Mixer", 12, "75%", 4, 3, 8, 5, 12],
     ["Piedmont Hospital Hiring Event", 21, "48%", 4, 3, 8, 5, 21],
     ["National Allied Health Job Expo", 21, "73%", 4, 3, 8, 5, 21],
     ["Texas Division Q4 Hiring Initiative", 21, "23%", 4, 3, 8, 5, 21],
   ],
 };

 export const StatsData = [
   {
      title: "Total Tickets",
      value: 186,
      color: "#1A202C",
      diff: "25% from last month",
      diffValue: 25,
      showDiffIcon: true,
   },
   {
      title: "Open",
      value: 78,
      color: "#1A202C",
      diff: "42% of the total",
      showDiffIcon: false,
   },
   {
      title: "In Progress",
      value: 56,
      color: "#E65100",
      diff: "30% of the total",
      showDiffIcon: false,
   },
   {
      title: "Completed",
      value: 34,
      color: "#1B5E20",
      diff: "18% of the total",
      showDiffIcon: false,
   },
   {
      title: "Overdue",
      value: 18,
      color: "#D32F2F",
      diff: "23% of the open",
      showDiffIcon: false,
   }
];


export const getStackedAreaChartData = () => {
   return [
     { period: 1, open: 15, inProgress: 15, completed: 15, overdue: 15 },
     { period: 2, open: 15, inProgress: 15, completed: 15, overdue: 15 },
     { period: 3, open: 15, inProgress: 15, completed: 15, overdue: 15 },
     { period: 4, open: 16, inProgress: 16, completed: 16, overdue: 16 },
     { period: 5, open: 16, inProgress: 16, completed: 16, overdue: 16 },
     { period: 6, open: 16, inProgress: 16, completed: 16, overdue: 16 },
     { period: 7, open: 16, inProgress: 16, completed: 16, overdue: 16 },
     { period: 8, open: 16, inProgress: 16, completed: 16, overdue: 16 },
     { period: 9, open: 16, inProgress: 16, completed: 16, overdue: 16 },
     { period: 10, open: 17, inProgress: 17, completed: 17, overdue: 17 },
     { period: 11, open: 18, inProgress: 16, completed: 19, overdue: 17 },
     { period: 12, open: 19, inProgress: 17, completed: 20, overdue: 18 },
     { period: 13, open: 20, inProgress: 18, completed: 21, overdue: 19 },
     { period: 14, open: 19, inProgress: 17, completed: 20, overdue: 18 },
     { period: 15, open: 18, inProgress: 16, completed: 19, overdue: 17 },
     { period: 16, open: 17, inProgress: 15, completed: 18, overdue: 16 },
     { period: 17, open: 16, inProgress: 14, completed: 17, overdue: 15 },
     { period: 18, open: 15, inProgress: 13, completed: 16, overdue: 14 },
     { period: 19, open: 14, inProgress: 12, completed: 15, overdue: 13 },
   ];
 };
 
 export const constructStackedAreaChart = ({
   data,
 }) => {
   if (!data?.length) return null;
 
   const colors = ['#8DDCA0', '#F2D280', '#649EF5', '#F89290'];
 
   return {
     chart: {
       type: "areaspline",
       height: 400
     },
     title: {
       text: null,
     },
     credits: {
       enabled: false,
     },
     xAxis: {
      min: 1,
       categories: data.map(item => item.period),
       labels: {
         style: {
           fontSize: "12px",
           color: "#777777",
         },
       },
       lineColor: "#929AAF",
       lineWidth: 2,
       gridLineWidth: 1,
       gridLineColor: "#E2E6F1",
     },
     yAxis: {
       min: 1,
       title: {
         enabled: false,
       },
       labels: {
         style: {
           color: "#777777",
           fontSize: "12px",
         },
         formatter: function() {
           return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact");
         },
       },
       lineWidth: 2,
       lineColor: "#E2E6F1",
       gridLineColor: "#E2E6F1",
     },
     tooltip: {
       useHTML: true,
       backgroundColor: "rgba(31, 31, 31, 0.9)",
       formatter: function () {
         const period = this.x;
         const seriesName = this.series.name;
         const value = this.y;
         
         return renderToStaticMarkup(
           <ChartTooltip
             title={`Period ${period}`}
             label={seriesName}
             value={formatNumberThousandSeparatedWithoutCurrency(value, "compact")}
           />
         );
       },
     },
     legend: {
      enabled: true,
      align: "right",
      verticalAlign: "top",
      layout: "horizontal",
      squareSymbol: true,
      x: -10,
      y: 10,
      itemStyle: {
        color: "#777777",
        fontSize: "12px",
      },
      symbolWidth: 12,
      symbolHeight: 12
    },
     plotOptions: {
       series: {
         stacking: "normal",
       },
     },
     series: [
       {
         name: "Open",
         data: data.map(item => item.open),
         color: colors[0],
         fillColor: colors[0],
         marker: {
           enabled: false,
         },
       },
       {
         name: "In Progress",
         data: data.map(item => item.inProgress),
         color: colors[1],
         fillColor: colors[1],
         marker: {
           enabled: false,
         },
       },
       {
         name: "Completed",
         data: data.map(item => item.completed),
         color: colors[2],
         fillColor: colors[2],
         marker: {
           enabled: false,
         },
       },
       {
         name: "Overdue",
         data: data.map(item => item.overdue),
         color: colors[3],
         fillColor: colors[3],
         marker: {
           enabled: false,
         },
       },
     ],
   };
 };
 