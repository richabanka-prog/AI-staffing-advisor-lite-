// Helper functions for demand forecasting data processing

// Process monthly job demand data
export const processJobDemandData = (rawData) => {
  if (!rawData || !Array.isArray(rawData)) return [];

  return rawData.map((item) => ({
    month: item.MONTH,
    category: item.CATEGORY,
    jobCount: parseInt(item.JOB_COUNT),
    totalPositions: parseInt(item.TOTAL_POSITIONS),
    avgPositionsPerJob: parseInt(item.TOTAL_POSITIONS) / parseInt(item.JOB_COUNT),
  }));
};

// Process candidate pipeline data
export const processCandidateData = (rawData) => {
  if (!rawData || !Array.isArray(rawData)) return [];

  return rawData.map((item) => ({
    category: item.CATEGORY,
    activityStage: item.ACTIVITY_STAGE,
    status: item.STATUS,
    candidateCount: parseInt(item.CANDIDATE_COUNT),
  }));
};

// Calculate demand trends by category
export const calculateDemandTrends = (jobData) => {
  const categoryTrends = {};

  jobData.forEach((item) => {
    if (!categoryTrends[item.category]) {
      categoryTrends[item.category] = [];
    }
    categoryTrends[item.category].push({
      month: item.month,
      positions: item.totalPositions,
      jobs: item.jobCount,
    });
  });

  // Calculate growth rates for each category
  Object.keys(categoryTrends).forEach((category) => {
    const data = categoryTrends[category].sort((a, b) => new Date(a.month) - new Date(b.month));

    for (let i = 1; i < data.length; i++) {
      const current = data[i].positions;
      const previous = data[i - 1].positions;
      data[i].growthRate = previous > 0 ? ((current - previous) / previous) * 100 : 0;
    }

    categoryTrends[category] = data;
  });

  return categoryTrends;
};

// Calculate supply-demand ratios
export const calculateSupplyDemandRatio = (jobData, candidateData) => {
  const demandByCategory = {};
  const supplyByCategory = {};

  // Aggregate demand (total positions needed)
  jobData.forEach((item) => {
    if (!demandByCategory[item.category]) {
      demandByCategory[item.category] = 0;
    }
    demandByCategory[item.category] += item.totalPositions;
  });

  // Aggregate supply (candidates in pipeline)
  candidateData.forEach((item) => {
    if (!supplyByCategory[item.category]) {
      supplyByCategory[item.category] = 0;
    }
    // Only count active pipeline stages (not post-start or withdrawn)
    if (
      ![
        "Post-Start",
        "Withdrawn/Rejected - Involuntary",
        "Withdrawn/Rejected - Voluntary",
        "Other",
      ].includes(item.activityStage)
    ) {
      supplyByCategory[item.category] += item.candidateCount;
    }
  });

  // Calculate ratios
  const ratios = {};
  Object.keys(demandByCategory).forEach((category) => {
    const demand = demandByCategory[category];
    const supply = supplyByCategory[category] || 0;
    ratios[category] = {
      demand,
      supply,
      ratio: demand > 0 ? supply / demand : 0,
      gap: demand - supply,
      gapPercentage: demand > 0 ? ((demand - supply) / demand) * 100 : 0,
    };
  });

  return ratios;
};

// Get top categories by demand
export const getTopCategoriesByDemand = (jobData, limit = 10) => {
  const categoryTotals = {};

  jobData.forEach((item) => {
    if (!categoryTotals[item.category]) {
      categoryTotals[item.category] = {
        category: item.category,
        totalPositions: 0,
        totalJobs: 0,
      };
    }
    categoryTotals[item.category].totalPositions += item.totalPositions;
    categoryTotals[item.category].totalJobs += item.jobCount;
  });

  return Object.values(categoryTotals)
    .sort((a, b) => b.totalPositions - a.totalPositions)
    .slice(0, limit);
};

// Forecast future demand based on historical trends
export const forecastDemand = (trendData, months = 3) => {
  const forecasts = {};

  Object.keys(trendData).forEach((category) => {
    const data = trendData[category];
    if (data.length < 2) return;

    // Simple linear regression for trend
    const recentData = data.slice(-6); // Use last 6 months
    const avgGrowthRate =
      recentData
        .filter((d) => d.growthRate !== undefined)
        .reduce((sum, d) => sum + d.growthRate, 0) /
      (recentData.length - 1);

    const lastMonth = data[data.length - 1];
    const forecastedPositions = Math.round(lastMonth.positions * (1 + avgGrowthRate / 100));

    forecasts[category] = {
      category,
      currentDemand: lastMonth.positions,
      forecastedDemand: forecastedPositions,
      growthRate: avgGrowthRate,
      confidence: Math.min(95, Math.max(60, 85 - Math.abs(avgGrowthRate) * 2)), // Confidence based on volatility
      trend: avgGrowthRate > 5 ? "Growing" : avgGrowthRate < -5 ? "Declining" : "Stable",
    };
  });

  return forecasts;
};

// Generate insights based on data analysis
export const generateInsights = (supplyDemandRatios, forecasts) => {
  const insights = [];

  // High demand, low supply insights
  Object.keys(supplyDemandRatios).forEach((category) => {
    const ratio = supplyDemandRatios[category];
    const forecast = forecasts[category];

    if (ratio.gapPercentage > 50 && ratio.demand > 100) {
      insights.push({
        type: "critical",
        category,
        title: `Critical Pipeline Gap in ${category}`,
        description: `${category} has ${ratio.gapPercentage.toFixed(1)}% pipeline gap with ${ratio.gap} missing candidates`,
        impact: `${ratio.demand} positions at risk`,
        priority: "High",
      });
    }

    if (forecast && forecast.growthRate > 20) {
      insights.push({
        type: "growth",
        category,
        title: `Rapid Growth Expected in ${category}`,
        description: `${category} showing ${forecast.growthRate.toFixed(1)}% growth trend`,
        impact: `${forecast.forecastedDemand - forecast.currentDemand} additional positions forecasted`,
        priority: "Medium",
      });
    }
  });

  return insights.slice(0, 5); // Return top 5 insights
};

// Mock data based on real structure for development
export const mockJobDemandData = [
  {
    MONTH: "2025-08-01 00:00:00.000",
    CATEGORY: "Industrial",
    JOB_COUNT: "471",
    TOTAL_POSITIONS: "1320",
  },
  {
    MONTH: "2025-08-01 00:00:00.000",
    CATEGORY: "Manufacturing",
    JOB_COUNT: "445",
    TOTAL_POSITIONS: "4292",
  },
  {
    MONTH: "2025-08-01 00:00:00.000",
    CATEGORY: "Assembly",
    JOB_COUNT: "368",
    TOTAL_POSITIONS: "1017",
  },
  {
    MONTH: "2025-08-01 00:00:00.000",
    CATEGORY: "Office/Clerical",
    JOB_COUNT: "360",
    TOTAL_POSITIONS: "834",
  },
  {
    MONTH: "2025-08-01 00:00:00.000",
    CATEGORY: "Accounting",
    JOB_COUNT: "389",
    TOTAL_POSITIONS: "414",
  },
  {
    MONTH: "2025-07-01 00:00:00.000",
    CATEGORY: "Industrial",
    JOB_COUNT: "450",
    TOTAL_POSITIONS: "1250",
  },
  {
    MONTH: "2025-07-01 00:00:00.000",
    CATEGORY: "Manufacturing",
    JOB_COUNT: "420",
    TOTAL_POSITIONS: "4100",
  },
  {
    MONTH: "2025-07-01 00:00:00.000",
    CATEGORY: "Assembly",
    JOB_COUNT: "340",
    TOTAL_POSITIONS: "980",
  },
  {
    MONTH: "2025-07-01 00:00:00.000",
    CATEGORY: "Office/Clerical",
    JOB_COUNT: "380",
    TOTAL_POSITIONS: "800",
  },
  {
    MONTH: "2025-07-01 00:00:00.000",
    CATEGORY: "Accounting",
    JOB_COUNT: "370",
    TOTAL_POSITIONS: "390",
  },
];

export const mockCandidateData = [
  { CATEGORY: "Industrial", ACTIVITY_STAGE: "Sourced", STATUS: "Active", CANDIDATE_COUNT: "2500" },
  {
    CATEGORY: "Industrial",
    ACTIVITY_STAGE: "Prescreen",
    STATUS: "Completed",
    CANDIDATE_COUNT: "1800",
  },
  {
    CATEGORY: "Industrial",
    ACTIVITY_STAGE: "Scheduled for Interview",
    STATUS: "Scheduled",
    CANDIDATE_COUNT: "1200",
  },
  {
    CATEGORY: "Manufacturing",
    ACTIVITY_STAGE: "Sourced",
    STATUS: "Active",
    CANDIDATE_COUNT: "3200",
  },
  {
    CATEGORY: "Manufacturing",
    ACTIVITY_STAGE: "Prescreen",
    STATUS: "Completed",
    CANDIDATE_COUNT: "2400",
  },
  { CATEGORY: "Assembly", ACTIVITY_STAGE: "Sourced", STATUS: "Active", CANDIDATE_COUNT: "1500" },
  {
    CATEGORY: "Assembly",
    ACTIVITY_STAGE: "Prescreen",
    STATUS: "Completed",
    CANDIDATE_COUNT: "1100",
  },
  {
    CATEGORY: "Office/Clerical",
    ACTIVITY_STAGE: "Sourced",
    STATUS: "Active",
    CANDIDATE_COUNT: "1800",
  },
  {
    CATEGORY: "Office/Clerical",
    ACTIVITY_STAGE: "Prescreen",
    STATUS: "Completed",
    CANDIDATE_COUNT: "1400",
  },
];
