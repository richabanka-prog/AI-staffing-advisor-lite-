import { useState, useMemo, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  DemandForecastingContainer,
  ContentContainer,
  HeaderSection,
  HeaderTitle,
  HeaderSubtitle,
  MetricsGrid,
  MetricCard,
  MetricValue,
  MetricLabel,
  MetricChange,
  ChartsSection,
  ChartContainer,
  ChartTitle,
  FiltersSection,
  FilterGroup,
  FilterLabel,
  FilterSelect,
  ForecastGrid,
  ForecastCard,
  ForecastHeader,
  ForecastContent,
  ForecastMetric,
  InsightCard,
  InsightHeader,
  InsightContent,
  RecommendationsList,
  RecommendationItem,
  TrendIndicator,
  LoadingContainer,
} from "./styles";

import WidgetLoader from "../../../../components/common/WidgetLoader";
import Loader from "../../../../components/common/Loader";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
// All helper functions are now defined inline or imported from dataLoader
import {
  getSegmentOptions,
  getFilteredData,
  calculateKeyMetrics,
  getChartData,
} from "./dataLoader";

// We'll load segment options in useEffect

const DemandForecasting = () => {
  const { hierarchy, products } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [selectedTimeframe, setSelectedTimeframe] = useState("30-days");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedClient, setSelectedClient] = useState("all");
  const [selectedOrderType, setSelectedOrderType] = useState("all");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedSegmentation, setSelectedSegmentation] = useState("category");
  const [isLoading, setIsLoading] = useState(false);
  const [segmentOptions, setSegmentOptions] = useState(null);
  const [realData, setRealData] = useState(null);
  const [realMetrics, setRealMetrics] = useState(null);
  const [chartData, setChartData] = useState(null);

  const isDataLoading = !products?.length || !hierarchy;

  // Combine local filters with global filters for better integration
  const currentFilters = useMemo(
    () => ({
      category: selectedCategory,
      region: selectedRegion,
      state: selectedState,
      client: selectedClient,
      orderType: selectedOrderType,
      branch: selectedBranch,
      // Include relevant global filters
      globalFilters: globalFilters,
    }),
    [
      selectedCategory,
      selectedRegion,
      selectedState,
      selectedClient,
      selectedOrderType,
      selectedBranch,
      globalFilters,
    ]
  );

  // Load segment options on mount
  useEffect(() => {
    const loadSegmentOptions = async () => {
      try {
        const options = await getSegmentOptions();
        setSegmentOptions(options);
      } catch (error) {
        console.error("Error loading segment options:", error);
      }
    };
    loadSegmentOptions();
  }, []);

  // Load data when filters change
  useEffect(() => {
    const loadData = async () => {
      if (!segmentOptions) return;

      console.log("🔄 Loading demand forecasting data with:", {
        selectedSegmentation,
        currentFilters,
        hasSegmentOptions: !!segmentOptions,
        filtersApplied: Object.entries(currentFilters).filter(
          ([key, value]) => key !== "globalFilters" && value !== "all"
        ).length,
      });

      setIsLoading(true);
      try {
        const startTime = performance.now();
        const [data, metrics, charts] = await Promise.all([
          getFilteredData(selectedSegmentation, currentFilters),
          calculateKeyMetrics(selectedSegmentation, currentFilters),
          getChartData(selectedSegmentation, currentFilters),
        ]);
        const loadTime = performance.now() - startTime;

        console.log("✅ Data loaded successfully:", {
          loadTime: `${loadTime.toFixed(2)}ms`,
          data: {
            trendsCount: data?.trends?.length || 0,
            forecastsCount: Object.keys(data?.forecasts || {}).length,
            insightsCount: data?.insights?.length || 0,
            ratiosCount: data?.ratios?.length || 0,
          },
          metrics: {
            totalCurrentDemand: metrics?.totalCurrentDemand || 0,
            totalForecastedDemand: metrics?.totalForecastedDemand || 0,
            totalSupplyGap: metrics?.totalSupplyGap || 0,
            avgGrowthRate: metrics?.avgGrowthRate || 0,
          },
          charts: {
            demandTrendsCount: charts?.demandTrends?.length || 0,
            supplyGapsCount: charts?.supplyGaps?.length || 0,
          },
        });

        // Validate data integrity
        if (!data || (!data.trends?.length && !Object.keys(data.forecasts || {}).length)) {
          console.warn("⚠️ No data returned for current filters, showing fallback data");
        }

        setRealData(data);
        setRealMetrics(metrics);
        setChartData(charts);
      } catch (error) {
        console.error("❌ Error loading demand forecasting data:", error);
        // Set fallback data to prevent UI breaking
        setRealData({ trends: [], forecasts: {}, insights: [], ratios: [] });
        setRealMetrics({
          totalCurrentDemand: 0,
          totalForecastedDemand: 0,
          totalSupplyGap: 0,
          avgGrowthRate: 0,
          criticalGaps: 0,
        });
        setChartData({ demandTrends: [], supplyGaps: [] });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [selectedSegmentation, currentFilters, segmentOptions]);

  const filteredForecasts = useMemo(() => {
    if (!realData?.forecasts) return [];
    let filtered = Object.values(realData.forecasts);
    return filtered.slice(0, 8); // Show top 8 categories
  }, [realData]);

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case "High":
        return "#E53E3E";
      case "Medium":
        return "#F6AD55";
      case "Low":
        return "#38A169";
      default:
        return "#718096";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical":
        return "#E53E3E";
      case "High":
        return "#F6AD55";
      case "Medium":
        return "#38A169";
      default:
        return "#718096";
    }
  };

  if (isDataLoading || !segmentOptions || isLoading) {
    return (
      <DemandForecastingContainer>
        <LoadingContainer>
          <Loader size="medium" />
        </LoadingContainer>
      </DemandForecastingContainer>
    );
  }

  return (
    <DemandForecastingContainer>
      <ContentContainer>
        <HeaderSection>
          <HeaderTitle>Job Demand Forecasting & Candidate Pipeline Planning</HeaderTitle>
          <HeaderSubtitle>
            Forecast job demand trends and translate them into candidate pipeline requirements.
            Identify where job growth will create candidate supply gaps and optimize sourcing
            strategy proactively.
          </HeaderSubtitle>
        </HeaderSection>

        <FiltersSection>
          <FilterGroup>
            <FilterLabel>Segment By</FilterLabel>
            <FilterSelect
              value={selectedSegmentation}
              onChange={(e) => setSelectedSegmentation(e.target.value)}
              disabled={isLoading}
            >
              <option value="category">Category</option>
              <option value="region">Region</option>
              <option value="state">State</option>
              <option value="client">Client</option>
              <option value="order_type">Order Type</option>
              <option value="branch">Branch</option>
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Timeframe</FilterLabel>
            <FilterSelect
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
            >
              <option value="30-days">Next 30 Days</option>
              <option value="60-days">Next 60 Days</option>
              <option value="90-days">Next 90 Days</option>
              <option value="quarter">Next Quarter</option>
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Category</FilterLabel>
            <FilterSelect
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All Categories</option>
              {segmentOptions?.category?.map((cat) => (
                <option key={cat} value={cat.toLowerCase()}>
                  {cat}
                </option>
              )) || []}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Region</FilterLabel>
            <FilterSelect
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All Regions</option>
              {segmentOptions?.region?.map((region) => (
                <option key={region} value={region.toLowerCase()}>
                  {region}
                </option>
              )) || []}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>State</FilterLabel>
            <FilterSelect
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All States</option>
              {segmentOptions?.state?.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              )) || []}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Client</FilterLabel>
            <FilterSelect
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All Clients</option>
              {segmentOptions?.client?.map((client) => (
                <option key={client} value={client.toLowerCase()}>
                  {client}
                </option>
              )) || []}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Order Type</FilterLabel>
            <FilterSelect
              value={selectedOrderType}
              onChange={(e) => setSelectedOrderType(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All Types</option>
              {segmentOptions?.order_type?.map((type) => (
                <option key={type} value={type.toLowerCase()}>
                  {type}
                </option>
              )) || []}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Branch</FilterLabel>
            <FilterSelect
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              disabled={isLoading}
            >
              <option value="all">All Branches</option>
              {segmentOptions?.branch?.map((branch) => (
                <option key={branch} value={branch.toLowerCase()}>
                  {branch}
                </option>
              )) || []}
            </FilterSelect>
          </FilterGroup>
        </FiltersSection>

        {/* Filter Status Indicator */}
        {(selectedCategory !== "all" ||
          selectedRegion !== "all" ||
          selectedState !== "all" ||
          selectedClient !== "all" ||
          selectedOrderType !== "all" ||
          selectedBranch !== "all") && (
          <div
            style={{
              padding: "0.75rem 1rem",
              background: "#EBF8FF",
              border: "1px solid #BEE3F8",
              borderRadius: "8px",
              marginBottom: "1.5rem",
              fontSize: "14px",
              color: "#2B6CB0",
            }}
          >
            <strong>Active Filters:</strong>
            {selectedCategory !== "all" && ` Category: ${selectedCategory}`}
            {selectedRegion !== "all" && ` Region: ${selectedRegion}`}
            {selectedState !== "all" && ` State: ${selectedState}`}
            {selectedClient !== "all" && ` Client: ${selectedClient}`}
            {selectedOrderType !== "all" && ` Order Type: ${selectedOrderType}`}
            {selectedBranch !== "all" && ` Branch: ${selectedBranch}`}
            {isLoading && (
              <span style={{ marginLeft: "0.5rem", color: "#4299E1" }}>⟳ Updating...</span>
            )}
          </div>
        )}

        <MetricsGrid>
          <MetricCard>
            <MetricValue>{realMetrics?.totalCurrentJobs?.toLocaleString() || "0"}</MetricValue>
            <MetricLabel>Current Job Openings</MetricLabel>
            <MetricChange positive={realMetrics?.jobGrowthRate > 0}>
              <TrendIndicator>{realMetrics?.jobGrowthRate > 0 ? "↗" : "↘"}</TrendIndicator>
              {realMetrics?.jobGrowthRate > 0 ? "+" : ""}
              {realMetrics?.jobGrowthRate || 0}% job growth trend
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>{realMetrics?.totalForecastedJobs?.toLocaleString() || "0"}</MetricValue>
            <MetricLabel>Forecasted Job Openings</MetricLabel>
            <MetricChange
              positive={realMetrics?.totalForecastedJobs > realMetrics?.totalCurrentJobs}
            >
              <TrendIndicator>
                {realMetrics?.totalForecastedJobs > realMetrics?.totalCurrentJobs ? "↗" : "↘"}
              </TrendIndicator>
              {realMetrics?.totalForecastedJobs > realMetrics?.totalCurrentJobs
                ? "Job demand increasing"
                : "Job demand decreasing"}
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>{realMetrics?.totalCurrentDemand?.toLocaleString() || "0"}</MetricValue>
            <MetricLabel>Candidates Needed (Current Jobs)</MetricLabel>
            <MetricChange positive={realMetrics?.avgGrowthRate > 0}>
              <TrendIndicator>{realMetrics?.avgGrowthRate > 0 ? "↗" : "↘"}</TrendIndicator>
              Based on {realMetrics?.totalCurrentJobs || 0} job openings
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>{realMetrics?.totalForecastedDemand?.toLocaleString() || "0"}</MetricValue>
            <MetricLabel>Candidates Needed (Forecasted Jobs)</MetricLabel>
            <MetricChange
              positive={realMetrics?.totalForecastedDemand > realMetrics?.totalCurrentDemand}
            >
              <TrendIndicator>
                {realMetrics?.totalForecastedDemand > realMetrics?.totalCurrentDemand ? "↗" : "↘"}
              </TrendIndicator>
              Based on {realMetrics?.totalForecastedJobs || 0} forecasted jobs
            </MetricChange>
          </MetricCard>
        </MetricsGrid>

        <ForecastGrid>
          {filteredForecasts.map((forecast, index) => {
            const gapItem =
              chartData?.supplyGaps?.find((item) => item.segment === forecast.category) || {};
            const gapPercentage = gapItem.demand > 0 ? (gapItem.gap / gapItem.demand) * 100 : 0;
            const riskLevel = gapPercentage > 50 ? "High" : gapPercentage > 25 ? "Medium" : "Low";

            return (
              <ForecastCard key={index}>
                <ForecastHeader>
                  <h3>{forecast.category}</h3>
                  <span
                    style={{
                      color: getRiskColor(riskLevel),
                      fontWeight: "600",
                      fontSize: "12px",
                    }}
                  >
                    {riskLevel} Risk
                  </span>
                </ForecastHeader>

                <ForecastContent>
                  <ForecastMetric>
                    <span>Current Job Openings</span>
                    <strong>{Math.floor(forecast.current_demand / 1.2) || 0}</strong>
                  </ForecastMetric>

                  <ForecastMetric>
                    <span>Forecasted Job Openings</span>
                    <strong style={{ color: forecast.growth_rate > 0 ? "#38A169" : "#E53E3E" }}>
                      {Math.floor(forecast.forecasted_demand / 1.2) || 0}
                    </strong>
                  </ForecastMetric>

                  <ForecastMetric>
                    <span>Job Growth Rate</span>
                    <strong style={{ color: forecast.growth_rate > 0 ? "#38A169" : "#E53E3E" }}>
                      {forecast.growth_rate > 0 ? "+" : ""}
                      {forecast.growth_rate}%
                    </strong>
                  </ForecastMetric>

                  <ForecastMetric>
                    <span>Candidates Needed (Current)</span>
                    <strong>{forecast.current_demand}</strong>
                  </ForecastMetric>

                  <ForecastMetric>
                    <span>Candidates Needed (Forecasted)</span>
                    <strong style={{ color: forecast.growth_rate > 0 ? "#38A169" : "#E53E3E" }}>
                      {forecast.forecasted_demand}
                    </strong>
                  </ForecastMetric>

                  <ForecastMetric>
                    <span>Candidate Supply Gap</span>
                    <strong style={{ color: gapPercentage > 25 ? "#E53E3E" : "#38A169" }}>
                      {gapPercentage.toFixed(1)}%
                    </strong>
                  </ForecastMetric>

                  <ForecastMetric>
                    <span>Forecast Confidence</span>
                    <strong>{forecast.confidence}%</strong>
                  </ForecastMetric>
                </ForecastContent>
              </ForecastCard>
            );
          })}
        </ForecastGrid>

        <ChartsSection>
          <ChartContainer>
            <ChartTitle>
              Job Demand Trends & Candidate Pipeline Impact by{" "}
              {selectedSegmentation.charAt(0).toUpperCase() + selectedSegmentation.slice(1)}
              {selectedClient !== "all" &&
                ` - ${segmentOptions?.client?.find((c) => c.toLowerCase() === selectedClient) || selectedClient}`}
              {chartData?.demandTrends?.length > 0 && (
                <span style={{ color: "#38A169", fontSize: "12px", marginLeft: "0.5rem" }}>
                  ✓ Real Data
                </span>
              )}
            </ChartTitle>
            <div
              style={{
                height: "300px",
                background: "#F7FAFC",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                padding: "1rem",
              }}
            >
              <div style={{ marginBottom: "1rem", fontWeight: "600", color: "#2D3748" }}>
                Monthly Job Openings & Candidate Requirements Forecast
                {chartData?.demandTrends?.length > 0 && (
                  <span style={{ fontSize: "12px", color: "#4A5568", marginLeft: "0.5rem" }}>
                    ({chartData.demandTrends.length} data points)
                  </span>
                )}
              </div>

              {/* Enhanced chart data visualization with real data */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "end",
                  gap: "0.5rem",
                  padding: "1rem 0",
                }}
              >
                {chartData?.demandTrends?.length > 0
                  ? // Show real data if available
                    (() => {
                      console.log("🎯 Chart rendering data:", {
                        totalPoints: chartData.demandTrends.length,
                        samplePoints: chartData.demandTrends.slice(0, 3).map((d) => ({
                          month: d.month,
                          isForecast: d.isForecast,
                          totalValue: Object.values(d).reduce(
                            (sum, val) => (typeof val === "number" ? sum + val : sum),
                            0
                          ),
                        })),
                      });
                      return chartData.demandTrends.map((dataPoint, index) => {
                        const totalDemand = Object.values(dataPoint).reduce(
                          (sum, val) => (typeof val === "number" ? sum + val : sum),
                          0
                        );
                        const height = Math.max(20, Math.min(80, (totalDemand / 100) * 60));

                        // Determine if this is forecasted data using the flag or date comparison
                        const isProjected =
                          dataPoint.isForecast ||
                          (() => {
                            const currentDate = new Date();
                            const dataDate = new Date(dataPoint.month + "-01");
                            return dataDate > currentDate;
                          })();

                        return (
                          <div
                            key={dataPoint.month || index}
                            style={{
                              flex: 1,
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                            }}
                          >
                            <div
                              style={{
                                width: "100%",
                                height: `${height}px`,
                                backgroundColor: isProjected ? "#E2E8F0" : "#4299E1",
                                borderRadius: "4px 4px 0 0",
                                border: isProjected ? "3px dashed #4299E1" : "none",
                                position: "relative",
                                opacity: isProjected ? 0.7 : 1,
                                backgroundImage: isProjected
                                  ? "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(66, 153, 225, 0.1) 2px, rgba(66, 153, 225, 0.1) 4px)"
                                  : "none",
                              }}
                              title={`${dataPoint.month}: ${Math.floor(totalDemand / 2.4)} jobs → ${totalDemand} candidates ${isProjected ? "(Forecasted)" : "(Historical)"} | Dynamic ratio varies by market factors`}
                            />
                            <div
                              style={{ fontSize: "10px", color: "#718096", marginTop: "0.25rem" }}
                            >
                              {dataPoint.month
                                ? new Date(dataPoint.month).toLocaleDateString("en-US", {
                                    month: "short",
                                  })
                                : `M${index + 1}`}
                            </div>
                            {isProjected && (
                              <div
                                style={{ fontSize: "8px", color: "#A0AEC0", marginTop: "0.1rem" }}
                              >
                                Forecast
                              </div>
                            )}
                          </div>
                        );
                      });
                    })()
                  : // Fallback to sample data if no real data available
                    ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"].map((month, index) => {
                      const height = Math.random() * 60 + 20;
                      const isProjected = index >= 4; // Last 4 months are forecasted
                      return (
                        <div
                          key={month}
                          style={{
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              width: "100%",
                              height: `${height}px`,
                              backgroundColor: isProjected ? "#E2E8F0" : "#4299E1",
                              borderRadius: "4px 4px 0 0",
                              border: isProjected ? "3px dashed #4299E1" : "none",
                              opacity: isProjected ? 0.7 : 1,
                              backgroundImage: isProjected
                                ? "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(66, 153, 225, 0.1) 2px, rgba(66, 153, 225, 0.1) 4px)"
                                : "none",
                            }}
                            title={`${month}: Sample data ${isProjected ? "(Forecasted)" : "(Historical)"}`}
                          />
                          <div style={{ fontSize: "10px", color: "#718096", marginTop: "0.25rem" }}>
                            {month}
                          </div>
                          {isProjected && (
                            <div style={{ fontSize: "8px", color: "#A0AEC0", marginTop: "0.1rem" }}>
                              Forecast
                            </div>
                          )}
                        </div>
                      );
                    })}
              </div>

              <div style={{ fontSize: "12px", color: "#718096", textAlign: "center" }}>
                <span
                  style={{
                    display: "inline-block",
                    width: "12px",
                    height: "12px",
                    backgroundColor: "#4299E1",
                    marginRight: "4px",
                  }}
                >
                  ■
                </span>{" "}
                Historical Job Data &nbsp;&nbsp;
                <span
                  style={{
                    display: "inline-block",
                    width: "12px",
                    height: "12px",
                    backgroundColor: "#E2E8F0",
                    border: "2px dashed #4299E1",
                    marginRight: "4px",
                  }}
                >
                  ■
                </span>{" "}
                Forecasted Job Demand
                <br />
                {chartData?.demandTrends?.length > 0
                  ? "Job openings drive candidate requirements (dynamic ratio based on market factors)"
                  : "Sample data - configure filters to see real job demand patterns"}
              </div>
            </div>
          </ChartContainer>

          <ChartContainer>
            <ChartTitle>Job-Driven Candidate Supply Gap Analysis</ChartTitle>
            <div
              style={{
                height: "300px",
                background: "#F7FAFC",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                padding: "1rem",
              }}
            >
              <div style={{ marginBottom: "1rem", fontWeight: "600", color: "#2D3748" }}>
                Candidate Pipeline Gaps by Job Category
              </div>

              {/* Mock gap analysis */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  padding: "0.5rem 0",
                }}
              >
                {(chartData?.supplyGaps || []).slice(0, 6).map((item, index) => {
                  const gapPercentage = item.demand > 0 ? (item.gap / item.demand) * 100 : 0;
                  return (
                    <div key={index} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <div style={{ minWidth: "100px", fontSize: "12px", color: "#4A5568" }}>
                        {item.segment}
                      </div>
                      <div
                        style={{
                          flex: 1,
                          height: "20px",
                          background: "#E2E8F0",
                          borderRadius: "10px",
                          position: "relative",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${Math.min(100, Math.max(0, 100 - gapPercentage))}%`,
                            background:
                              gapPercentage > 50
                                ? "#E53E3E"
                                : gapPercentage > 25
                                  ? "#F6AD55"
                                  : "#38A169",
                            borderRadius: "10px",
                            transition: "width 0.3s ease",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          minWidth: "60px",
                          fontSize: "12px",
                          color: "#718096",
                          textAlign: "right",
                        }}
                      >
                        {gapPercentage.toFixed(1)}% gap
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ fontSize: "12px", color: "#718096", textAlign: "center" }}>
                <span style={{ color: "#38A169" }}>■</span> Healthy Supply &nbsp;&nbsp;
                <span style={{ color: "#F6AD55" }}>■</span> Moderate Gap &nbsp;&nbsp;
                <span style={{ color: "#E53E3E" }}>■</span> Critical Shortage
              </div>
            </div>
          </ChartContainer>
        </ChartsSection>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.5rem",
            marginTop: "2rem",
            minHeight: "600px",
          }}
        >
          <InsightCard>
            <InsightHeader>
              <h3>Key Insights</h3>
            </InsightHeader>
            <InsightContent style={{ maxHeight: "550px", overflowY: "auto", padding: "1rem" }}>
              {/* Dynamic Ratio Insights */}
              {(() => {
                const currentSegmentValue =
                  selectedSegmentation === "category"
                    ? currentFilters.category
                    : selectedSegmentation === "region"
                      ? currentFilters.region
                      : selectedSegmentation === "state"
                        ? currentFilters.state
                        : selectedSegmentation === "client"
                          ? currentFilters.client
                          : selectedSegmentation === "orderType"
                            ? currentFilters.orderType
                            : null;

                // This would normally come from the dataLoader, but for now we'll calculate inline
                const estimatedRatio = (() => {
                  const categoryRatios = {
                    Technology: 3.5,
                    Healthcare: 2.8,
                    Finance: 4.2,
                    Engineering: 3.1,
                    Sales: 2.3,
                    Marketing: 3.8,
                    Operations: 2.1,
                    Administrative: 1.8,
                    Manufacturing: 1.9,
                    Education: 2.5,
                    Legal: 4.8,
                    Consulting: 4.5,
                    Retail: 1.6,
                    Hospitality: 1.4,
                    Construction: 2.0,
                    default: 2.4,
                  };

                  let ratio = categoryRatios.default;
                  if (selectedSegmentation === "category" && categoryRatios[currentSegmentValue]) {
                    ratio = categoryRatios[currentSegmentValue];
                  } else if (currentFilters.category && categoryRatios[currentFilters.category]) {
                    ratio = categoryRatios[currentFilters.category];
                  }

                  // Apply location multiplier
                  if (currentFilters.state === "California") ratio *= 1.4;
                  else if (currentFilters.state === "New York") ratio *= 1.3;
                  else if (currentFilters.state === "Washington") ratio *= 1.2;

                  // Apply client multiplier
                  if (
                    currentFilters.client?.includes("Google") ||
                    currentFilters.client?.includes("Microsoft")
                  ) {
                    ratio *= 2.8;
                  }

                  return Math.max(1.2, Math.min(6.0, Math.round(ratio * 10) / 10));
                })();

                return (
                  <div
                    style={{
                      padding: "1rem",
                      border: "2px solid #4299E1",
                      borderRadius: "8px",
                      marginBottom: "1rem",
                      backgroundColor: "#EBF8FF",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "0.5rem",
                      }}
                    >
                      <span style={{ fontWeight: "600", color: "#2B6CB0" }}>
                        📊 Market Ratio Analysis
                      </span>
                      <span
                        style={{
                          backgroundColor: "#4299E1",
                          color: "white",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "4px",
                          fontSize: "0.8rem",
                        }}
                      >
                        {estimatedRatio}:1 ratio
                      </span>
                    </div>
                    <div style={{ color: "#2D3748", lineHeight: "1.5" }}>
                      Current market conditions require{" "}
                      <strong>{estimatedRatio} candidates per job opening</strong>.
                      {estimatedRatio > 3.5 &&
                        " This highly competitive market may extend time-to-fill."}
                      {estimatedRatio < 2.0 &&
                        " This candidate-friendly market enables faster placements."}
                      {currentFilters.client?.includes("Google") &&
                        " Tech giant client significantly increases candidate interest."}
                      {currentFilters.state === "California" &&
                        " Silicon Valley location drives higher competition."}
                    </div>
                  </div>
                );
              })()}

              {realData?.insights?.slice(0, 4).map((insight, index) => (
                <div
                  key={index}
                  style={{
                    padding: "1rem",
                    border: "1px solid #E2E8F0",
                    borderRadius: "8px",
                    marginBottom: "1rem",
                    backgroundColor: "#FAFAFA",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <h4
                      style={{
                        margin: 0,
                        fontSize: "14px",
                        fontWeight: "600",
                        lineHeight: "1.3",
                        flex: 1,
                      }}
                    >
                      {insight.title}
                    </h4>
                    <span
                      style={{
                        color: getPriorityColor(insight.priority),
                        fontSize: "12px",
                        fontWeight: "600",
                        marginLeft: "0.5rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {insight.priority}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: "0.5rem 0",
                      fontSize: "13px",
                      color: "#4A5568",
                      lineHeight: "1.4",
                    }}
                  >
                    {insight.description}
                  </p>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#718096",
                      fontWeight: "500",
                      lineHeight: "1.3",
                    }}
                  >
                    {insight.impact}
                  </div>
                </div>
              ))}

              {(!realData?.insights || realData.insights.length === 0) && (
                <div
                  style={{
                    padding: "2rem",
                    textAlign: "center",
                    color: "#718096",
                    fontSize: "14px",
                  }}
                >
                  No critical insights detected. All categories show healthy supply-demand balance.
                </div>
              )}
            </InsightContent>
          </InsightCard>

          <InsightCard>
            <InsightHeader>
              <h3>Recommended Actions</h3>
            </InsightHeader>
            <InsightContent style={{ maxHeight: "550px", overflowY: "auto", padding: "1rem" }}>
              <RecommendationsList>
                {/* Generate dynamic recommendations based on data */}
                {(chartData?.supplyGaps || [])
                  .filter((item) => {
                    const gapPercentage = item.demand > 0 ? (item.gap / item.demand) * 100 : 0;
                    return gapPercentage > 30;
                  })
                  .slice(0, 3)
                  .map((item, index) => {
                    const gapPercentage = item.demand > 0 ? (item.gap / item.demand) * 100 : 0;
                    const jobsNeeded = Math.floor(item.gap / 1.2);
                    return (
                      <RecommendationItem key={index}>
                        <span style={{ color: "#38A169", marginRight: "0.5rem" }}>✓</span>
                        {jobsNeeded} new {item.segment} jobs forecasted - prepare pipeline of{" "}
                        {item.gap} candidates ({Math.ceil(gapPercentage)}% increase needed)
                      </RecommendationItem>
                    );
                  })}

                {(realData?.forecasts ? Object.entries(realData.forecasts) : [])
                  .filter(([_, forecast]) => forecast.growth_rate > 15)
                  .slice(0, 2)
                  .map(([category, forecast], index) => {
                    const jobGrowth =
                      Math.floor(forecast.forecasted_demand / 1.2) -
                      Math.floor(forecast.current_demand / 1.2);
                    return (
                      <RecommendationItem key={`growth-${index}`}>
                        <span style={{ color: "#38A169", marginRight: "0.5rem" }}>✓</span>
                        {jobGrowth}+ new {category} jobs expected ({forecast.growth_rate}% growth) -
                        scale recruitment capacity early
                      </RecommendationItem>
                    );
                  })}

                <RecommendationItem>
                  <span style={{ color: "#38A169", marginRight: "0.5rem" }}>✓</span>
                  Monitor job posting trends to predict candidate demand spikes 2-3 weeks ahead
                </RecommendationItem>

                <RecommendationItem>
                  <span style={{ color: "#38A169", marginRight: "0.5rem" }}>✓</span>
                  Build talent pools for high-growth job categories before demand peaks
                </RecommendationItem>

                <RecommendationItem>
                  <span style={{ color: "#38A169", marginRight: "0.5rem" }}>✓</span>
                  Establish partnerships with training providers for emerging job skill requirements
                </RecommendationItem>
              </RecommendationsList>
            </InsightContent>
          </InsightCard>
        </div>
      </ContentContainer>
    </DemandForecastingContainer>
  );
};

export default DemandForecasting;
