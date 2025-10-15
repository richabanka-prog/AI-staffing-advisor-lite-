export const ChatbotPerformanceData = [
   {
     "avg_response_time": {
       "value": 1.2,
       "rendered": "1.2s"
     },
     "questions_answered": {
       "value": 82,
       "rendered": "82%"
     },
     "candidate_satisfaction": {
       "value": 82,
       "rendered": "82"
     },
     "avg_response_time_diff": {
       "value": 0.2,
       "rendered": "0.2s"
     },
     "questions_answered_diff": {
       "value": -34,
       "rendered": "-34%"
     },
     "candidate_satisfaction_diff": {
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
       "title": "Avg Response time",
       "countTargetKey": "avg_response_time",
       "countValueKey": "rendered",
       "descriptionTargetKey": "avg_response_time_diff",
       "descriptionValueKey": "rendered",
     },
     {
       "title": "Questions answered",
       "countTargetKey": "questions_answered", 
       "countValueKey": "rendered",
       "descriptionTargetKey": "questions_answered_diff",
       "descriptionValueKey": "rendered",
     },
     {
       "title": "Candidate Satisfaction Score",
       "countTargetKey": "candidate_satisfaction",
       "countValueKey": "rendered", 
       "descriptionTargetKey": "candidate_satisfaction_diff",
       "descriptionValueKey": "rendered",
     }
   ],
   "orientation": "vertical"
 };