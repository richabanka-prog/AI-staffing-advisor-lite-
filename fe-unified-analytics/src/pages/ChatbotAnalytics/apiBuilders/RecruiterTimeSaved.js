export const RecruiterTimeSavedData = [
   {
     date: "2024-01-01",
     timeSaved: 25, // hours
     listData: {
       screening: 8,
       interviewScheduling: 17
     }
   },
   {
     date: "2024-01-02", 
     timeSaved: 28,
     listData: {
       screening: 10,
       interviewScheduling: 18
     }
   },
   {
     date: "2024-01-03",
     timeSaved: 32,
     listData: {
       screening: 12,
       interviewScheduling: 20
     }
   },
   {
     date: "2024-01-04",
     timeSaved: 38,
     listData: {
       screening: 15,
       interviewScheduling: 23
     }
   },
   {
     date: "2024-01-05",
     timeSaved: 35,
     listData: {
       screening: 12,
       interviewScheduling: 23
     }
   }
 ];

 export const RecruiterTimeSavedConfig = {
   title: "Recruiter's time saved",
   showTitle: true,
   xAxisKey: "date",
   yAxisKey: "timeSaved",
   scoreLabel: "Avg time saved",
   scoreUnit: "h", // hours unit
   chartHeight: 120,
   // List configuration
   showList: true,
   listConfig: [
     {
       label: "Time saved in screening",
       key: "screening",
       unit: "h"
     },
     {
       label: "Time saved in interview scheduling", 
       key: "interviewScheduling",
       unit: "h"
     }
   ]
 };