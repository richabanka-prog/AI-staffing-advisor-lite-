export const HCA_TABS = [
  {
    title: "Journey",
    key: "journey",
    page: "Conversational Recruiting"
  },
  {
    title: "Interviewer",
    key: "interviews",
    page: "AI Interviewer insights"
  },
  {
    title: "Messaging",
    key: "messaging",
    page: "AI Messaging insights"
  },
  {
    title: "Scheduling",
    key: "scheduling",
    page: "AI Scheduling insights"
  },
  {
    title: "Campaigns",
    key: "campaigns",
    page: "AI Campaigns insights"
  }
]

export const HCA_ADVANCED_FILTERS = {
  "journey": [
    {
      placeholder: "Select source",
      name: "source",
      options: [
        { display: "All sources" },
        { display: "Referrals" },
        { display: "Indeed" },
        { display: "LinkedIn" },
      ]
    },
    {
      placeholder: "Select location",
      name: "jc",
      options: [
        { display: "All Job categories" },
        { display: "RN" },
        { display: "CNA" },
      ]
    }
  ],
  "interviews": [
    {
      placeholder: "Select facilty",
      name: "facility",
      options: [
        { display: "All facilities" },
        { display: "Dallas General" },
        { display: "Houston Medical" },
        { display: "Austin General" },
      ]
    },
    {
      placeholder: "Select location",
      name: "jc",
      options: [
        { display: "All Job categories" },
        { display: "RN" },
        { display: "CNA" },
      ]
    }
  ],
  "messaging": [
    {
      placeholder: "Select facilty",
      name: "facility",
      options: [
        { display: "All facilities" },
        { display: "Dallas General" },
        { display: "Houston Medical" },
        { display: "Austin General" },
      ]
    },
  ],
  "scheduling": [
    {
      placeholder: "Select facilty",
      name: "facility",
      options: [
        { display: "All facilities" },
        { display: "Dallas General" },
        { display: "Houston Medical" },
        { display: "Austin General" },
      ]
    },
  ]
}