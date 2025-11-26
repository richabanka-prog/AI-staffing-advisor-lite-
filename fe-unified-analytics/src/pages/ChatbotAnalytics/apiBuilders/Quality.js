export const ChatbotPerformanceData = [
   {
     "candidate_satisfaction": {
       "value": 1.2,
       "rendered": "1.2s"
     },
     "resolution_rate": {
       "value": 82,
       "rendered": "82%"
     },
     "questions_answered": {
       "value": 82,
       "rendered": "82"
     },
     "candidate_satisfaction_diff": {
       "value": 0.2,
       "rendered": "0.2s"
     },
     "resolution_rate_diff": {
       "value": -34,
       "rendered": "-34%"
     },
     "questions_answered_diff": {
       "value": -34,
       "rendered": "-34"
     }
   }
 ];

 export const ChatbotPerformanceConfig = {
   "showTitle": true,
   "title": "Chatbot Performance",
   "titleAtTop": true,
   "singleRecord": true,
   "recordPosition": "last",
   "descriptionSuffix": " from last month",
   "iconHeight": 24,
   "iconWidth": 24,
   "isDiffIconRequired": true,
   "descriptionDefaultText": "No change from last month",
   "dataConfig": [
     {
       "title": "Candidate satisfaction score",
       "countTargetKey": "candidate_satisfaction",
       "countValueKey": "rendered",
       "descriptionTargetKey": "candidate_satisfaction_diff",
       "descriptionValueKey": "rendered",
       "icon": "thumbUp",
     },
     {
       "title": "Resolution rate",
       "countTargetKey": "resolution_rate", 
       "countValueKey": "rendered",
       "descriptionTargetKey": "resolution_rate_diff",
       "descriptionValueKey": "rendered",
       "icon": "win",
     },
     {
       "title": "Question answered",
       "countTargetKey": "questions_answered",
       "countValueKey": "rendered", 
       "descriptionTargetKey": "questions_answered_diff",
       "descriptionValueKey": "rendered",
       "icon": "CRM__relevant",
     },
     {
       "title": "Avg response time",
       "countTargetKey": "avg_response_time",
       "countValueKey": "rendered", 
       "descriptionTargetKey": "avg_response_time_diff",
       "descriptionValueKey": "rendered",
       "icon": "postingDuration",
     }
   ],
   "orientation": "vertical"
 };