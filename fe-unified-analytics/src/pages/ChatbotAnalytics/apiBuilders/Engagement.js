export const EngagementData = [
   {
     date: "2024-01-01",
     engagement: 45,
     totalEngagements: 1250,
     engagementDiff: 12,
     currentActiveEngagements: 89
   },
   {
     date: "2024-01-02", 
     engagement: 52,
     totalEngagements: 1302,
     engagementDiff: 15,
     currentActiveEngagements: 94
   },
   {
     date: "2024-01-03",
     engagement: 48,
     totalEngagements: 1350,
     engagementDiff: 8,
     currentActiveEngagements: 87
   },
   {
     date: "2024-01-04",
     engagement: 65,
     totalEngagements: 1415,
     engagementDiff: 22,
     currentActiveEngagements: 102
   },
   {
     date: "2024-01-05",
     engagement: 58,
     totalEngagements: 1473,
     engagementDiff: 18,
     currentActiveEngagements: 96
   },
   {
     date: "2024-01-06",
     engagement: 72,
     totalEngagements: 1545,
     engagementDiff: 25,
     currentActiveEngagements: 108
   },
   {
     date: "2024-01-07",
     engagement: 68,
     totalEngagements: 1613,
     engagementDiff: 21,
     currentActiveEngagements: 105
   }
 ];
 
 export const EngagementConfig = {
   title: "Engagement over time",
   showTitle: true,
   xAxisKey: "date", 
   yAxisKey: "engagement",
   scoreLabel: "Avg Daily Engagement",
   scoreUnit: "%",
   showScore: true,
   strokeWidth: 3,
   color: "#512DA8",
   // Total stat configuration
   showTotalStat: true,
   totalStatConfig: {
     label: "Total Engagements",
     key: "totalEngagements",
     diffKey: "engagementDiff",
     diffSuffix: " from last week"
   },
   showBottomStats: true,
   bottomStatsConfig: [
     {
       label: "Active engagements right now",
       key: "currentActiveEngagements",
       unit: ""
     }
   ]
 };