/**
 * Centralized Data Loader
 * Loads data from the centralized JSON file for all dashboard components
 */

let centralizedData = null;

/**
 * Load centralized data from JSON file
 * @returns {Promise<Object>} The centralized data object
 */
export const loadCentralizedData = async () => {
  if (centralizedData) {
    return centralizedData;
  }

  try {
    console.log("🔄 Loading centralized data from /centralized_dashboard_data.json...");
    const response = await fetch("/centralized_dashboard_data.json");
    if (!response.ok) {
      throw new Error(`Failed to load centralized data: ${response.statusText}`);
    }
    centralizedData = await response.json();
    console.log("✅ Centralized data loaded successfully:", {
      overview1Sections: Object.keys(centralizedData.overview1_data?.business_leader || {}),
      programmaticSections: Object.keys(centralizedData.programmatic_intelligence_data || {}),
    });
    return centralizedData;
  } catch (error) {
    console.error("❌ Error loading centralized data:", error);
    // Return empty structure to prevent crashes
    return {
      overview1_data: {
        business_leader: {},
      },
      programmatic_intelligence_data: {},
    };
  }
};

/**
 * Get Overview1 Business Leader data
 * @returns {Promise<Object>} Business leader dashboard data
 */
export const getOverview1BusinessLeaderData = async () => {
  const data = await loadCentralizedData();
  return data.overview1_data?.business_leader || {};
};

/**
 * Get Programmatic Intelligence data
 * @returns {Promise<Object>} Programmatic intelligence dashboard data
 */
export const getProgrammaticIntelligenceData = async () => {
  const data = await loadCentralizedData();
  return data.programmatic_intelligence_data || {};
};

/**
 * Get specific data section from Overview1 (Business Leader or Recruiter)
 * @param {string} section - The section name (e.g., 'business_metrics', 'top_clients', 'recruiter')
 * @returns {Promise<any>} The requested data section
 */
export const getOverview1Section = async (section) => {
  const data = await loadCentralizedData();
  const overview1Data = data.overview1_data || {};

  // If requesting 'recruiter' section, return the entire recruiter object
  if (section === "recruiter") {
    return overview1Data.recruiter || {};
  }

  // Otherwise, look in business_leader section (existing behavior)
  const businessLeaderData = overview1Data.business_leader || {};
  return businessLeaderData[section] || [];
};

/**
 * Get specific data section from Programmatic Intelligence
 * @param {string} section - The section name (e.g., 'metrics', 'intelligence_insights')
 * @returns {Promise<any>} The requested data section
 */
export const getProgrammaticIntelligenceSection = async (section) => {
  const programmaticData = await getProgrammaticIntelligenceData();
  return programmaticData[section] || [];
};

/**
 * Transform insights recommendations data to match widget expected format
 * @param {Array} insights - Raw insights data
 * @returns {Array} Transformed insights data with JSON stringified fields
 */
export const transformInsightsRecommendations = (insights) => {
  return insights.map((insight) => ({
    ...insight,
    Recommendations: JSON.stringify(insight.Recommendations || []),
    "Client Order Map": JSON.stringify(insight.Client_Order_Map || {}),
    "Cost Center Order Map": JSON.stringify(insight.Cost_Center_Order_Map || {}),
    Tags: JSON.stringify(insight.Tags || []),
  }));
};

/**
 * Clear cached data (useful for development/testing)
 */
export const clearCachedData = () => {
  centralizedData = null;
};
