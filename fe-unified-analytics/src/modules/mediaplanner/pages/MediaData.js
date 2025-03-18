const MediaData = {
  data: {
    publisherData: {
      publisherWise: [
        {
          publisherId: "string",
          publisherName: "string",
          pqs: 0,
          budgetAllocated: 0,
          expectedCPA: 0,
          expectedApplies: 0,
          expectedCPH: 0,
          expectedHires: 0,
          clicks: 0,
        },
      ],
      publisherDataSummary: {
        publisherId: "string",
        publisherName: "string",
        pqs: 0,
        budgetAllocated: 0,
        expectedCPA: 0,
        expectedApplies: 0,
        expectedCPH: 0,
        expectedHires: 0,
        clicks: 0,
      },
    },
    campaignData: {
      campaignWiseData: [
        {
          campaignId: "string",
          campaignName: "string",
          budgetAllocated: 0,
          expectedApplies: 0,
          expectedCPA: 0,
          totalJobs: 0,
          jobs: {
            originalJobs: 0,
            expandedJobs: 0,
          },
        },
      ],
      campaignDataSummary: {
        campaignId: "string",
        campaignName: "string",
        budgetAllocated: 0,
        expectedApplies: 0,
        expectedCPA: 0,
        totalJobs: 0,
        jobs: {
          originalJobs: 0,
          expandedJobs: 0,
        },
      },
    },
    generateReportInput: {
      performanceInput: {
        primaryGoalType: "BUDGET",
        primaryGoalValue: 0,
        secondaryGoalType: "BUDGET",
        secondaryGoalValue: 0,
      },
      conversionInput: {
        ctaPercentage: 0,
        athPercentage: 0,
      },
      tradingStrategy: "Balanced",
      additionalSettings: {
        easyApply: true,
        mojoApply: true,
        titleExpansions: true,
        locationExpansions: true,
      },
    },
  },
};
