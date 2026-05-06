import React, { useState, useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { useSearchParams } from "react-router-dom";

import {
  ProgrammaticIntelligenceContainer,
  ProgrammaticIntelligenceHeader,
  ProgrammaticIntelligenceTitle,
  ProgrammaticIntelligenceSubtitle,
  ProgrammaticIntelligenceContent,
  MetricsGrid,
  MetricCard,
  MetricValue,
  MetricLabel,
  MetricChange,
  WidgetsGrid,
  WidgetCard,
  WidgetHeader,
  WidgetContent,
  TriggerCard,
  TriggerGrid,
  TriggerStatus,
  TriggerPriority,
  TriggerType,
  CampaignCard,
  CampaignGrid,
  FilterGroup,
  FilterSelect,
  FilterLabel,
  ActionButton,
  StatusBadge,
  PerformanceIndicator,
} from "./styles";

import Loader from "../../../../components/common/Loader";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { getProgrammaticIntelligenceSection } from "../../../../utils/centralizedDataLoader";

const ProgrammaticIntelligence = () => {
  let [searchParams] = useSearchParams();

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

  const [isLoading, setIsLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedJobType, setSelectedJobType] = useState("all");
  const [selectedTimeframe, setSelectedTimeframe] = useState("current");
  const [selectedTriggerType, setSelectedTriggerType] = useState("all");

  // Load metrics from centralized data
  const [gtmMetrics, setGtmMetrics] = useState({});

  useEffect(() => {
    const loadMetrics = async () => {
      const metrics = await getProgrammaticIntelligenceSection("metrics");
      setGtmMetrics(metrics);
    };
    loadMetrics();
  }, []);

  // Load intelligence insights from centralized data
  const [intelligenceInsights, setIntelligenceInsights] = useState([]);

  useEffect(() => {
    const loadInsights = async () => {
      const insights = await getProgrammaticIntelligenceSection("intelligence_insights");
      setIntelligenceInsights(insights);
    };
    loadInsights();
  }, []);

  // Load predictive triggers from centralized data
  const [predictiveTriggers, setPredictiveTriggers] = useState([]);

  useEffect(() => {
    const loadTriggers = async () => {
      const triggers = await getProgrammaticIntelligenceSection("predictive_triggers");
      setPredictiveTriggers(triggers);
    };
    loadTriggers();
  }, []);

  // Load active campaigns from centralized data
  const [activeCampaigns, setActiveCampaigns] = useState([]);

  useEffect(() => {
    const loadCampaigns = async () => {
      const campaigns = await getProgrammaticIntelligenceSection("active_campaigns");
      setActiveCampaigns(campaigns);
    };
    loadCampaigns();
  }, []);

  const budgetOptimization = useMemo(
    () => [
      {
        category: "Healthcare",
        currentSpend: 4500,
        recommendedSpend: 5200,
        adjustment: "+15%",
        reason: "High demand, low supply",
        roi: 420,
      },
      {
        category: "Technology",
        currentSpend: 3200,
        recommendedSpend: 2800,
        adjustment: "-12%",
        reason: "Oversaturated market",
        roi: 280,
      },
      {
        category: "Manufacturing",
        currentSpend: 2100,
        recommendedSpend: 2600,
        adjustment: "+24%",
        reason: "Seasonal demand increase",
        roi: 350,
      },
      {
        category: "Finance",
        currentSpend: 1800,
        recommendedSpend: 1800,
        adjustment: "0%",
        reason: "Optimal allocation",
        roi: 310,
      },
      {
        category: "Retail",
        currentSpend: 2800,
        recommendedSpend: 3400,
        adjustment: "+21%",
        reason: "Holiday season surge expected",
        roi: 385,
      },
      {
        category: "Logistics",
        currentSpend: 1950,
        recommendedSpend: 1650,
        adjustment: "-15%",
        reason: "Market saturation detected",
        roi: 265,
      },
      {
        category: "Education",
        currentSpend: 1200,
        recommendedSpend: 1560,
        adjustment: "+30%",
        reason: "Academic year hiring peak",
        roi: 340,
      },
      {
        category: "Construction",
        currentSpend: 2200,
        recommendedSpend: 2750,
        adjustment: "+25%",
        reason: "Infrastructure project boom",
        roi: 395,
      },
      {
        category: "Hospitality",
        currentSpend: 1600,
        recommendedSpend: 1440,
        adjustment: "-10%",
        reason: "Seasonal downturn period",
        roi: 290,
      },
      {
        category: "Marketing",
        currentSpend: 1400,
        recommendedSpend: 1820,
        adjustment: "+30%",
        reason: "Digital transformation demand",
        roi: 360,
      },
    ],
    []
  );

  // Helper functions
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "#EF4444";
      case "medium":
        return "#F59E0B";
      case "low":
        return "#10B981";
      default:
        return "#64748B";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "#10B981";
      case "pending":
        return "#F59E0B";
      case "paused":
        return "#EF4444";
      case "monitoring":
        return "#1E40AF";
      default:
        return "#64748B";
    }
  };

  const getPerformanceColor = (performance) => {
    switch (performance) {
      case "excellent":
        return "#10B981";
      case "good":
        return "#1E40AF";
      case "poor":
        return "#EF4444";
      default:
        return "#64748B";
    }
  };

  // Filter triggers based on selected type
  const filteredTriggers = useMemo(() => {
    if (selectedTriggerType === "all") {
      return predictiveTriggers;
    }
    return predictiveTriggers.filter((trigger) => trigger.type === selectedTriggerType);
  }, [predictiveTriggers, selectedTriggerType]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const isLoadingData =
    !products?.length ||
    !hierarchy ||
    isLoading ||
    !gtmMetrics.activeTriggers ||
    !intelligenceInsights.length ||
    !predictiveTriggers.length;

  if (isLoadingData) {
    return (
      <ProgrammaticIntelligenceContainer>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          <Loader size="medium" />
        </div>
      </ProgrammaticIntelligenceContainer>
    );
  }

  return (
    <ProgrammaticIntelligenceContainer>
      <ProgrammaticIntelligenceHeader>
        <div>
          <ProgrammaticIntelligenceTitle>
            🎯 Programmatic Intelligence
          </ProgrammaticIntelligenceTitle>
          <ProgrammaticIntelligenceSubtitle>
            AI-powered workflow: Identify risky jobs → Analyze intelligence → Recommend sponsorship
            → Track performance → Optimize ROI
          </ProgrammaticIntelligenceSubtitle>
        </div>

        <div
          style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginTop: "0.75rem" }}
        >
          <FilterGroup>
            <FilterLabel>Region</FilterLabel>
            <FilterSelect
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              <option value="all">All Regions</option>
              <option value="northeast">Northeast</option>
              <option value="southeast">Southeast</option>
              <option value="midwest">Midwest</option>
              <option value="west">West Coast</option>
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Job Type</FilterLabel>
            <FilterSelect
              value={selectedJobType}
              onChange={(e) => setSelectedJobType(e.target.value)}
            >
              <option value="all">All Job Types</option>
              <option value="healthcare">Healthcare</option>
              <option value="technology">Technology</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="finance">Finance</option>
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Timeframe</FilterLabel>
            <FilterSelect
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
            >
              <option value="current">Current Period</option>
              <option value="weekly">Weekly View</option>
              <option value="monthly">Monthly View</option>
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Trigger Type</FilterLabel>
            <FilterSelect
              value={selectedTriggerType}
              onChange={(e) => setSelectedTriggerType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="automated">🤖 Automated Only</option>
              <option value="manual">👤 Manual Only</option>
            </FilterSelect>
          </FilterGroup>
        </div>
      </ProgrammaticIntelligenceHeader>

      <ProgrammaticIntelligenceContent>
        {/* Key GTM Metrics */}
        <MetricsGrid>
          <MetricCard>
            <MetricValue>{gtmMetrics.activeTriggers.value}</MetricValue>
            <MetricLabel>Active Triggers</MetricLabel>
            <MetricChange>
              <span style={{ fontSize: "12px", color: "#64748B" }}>
                {gtmMetrics.activeTriggers.automated} automated • {gtmMetrics.activeTriggers.manual}{" "}
                manual
              </span>
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>{gtmMetrics.budgetUtilization.value}%</MetricValue>
            <MetricLabel>Budget Utilization</MetricLabel>
            <MetricChange positive={gtmMetrics.budgetUtilization.change > 0}>
              {gtmMetrics.budgetUtilization.change > 0 ? "↗" : "↘"}{" "}
              {Math.abs(gtmMetrics.budgetUtilization.change)}% vs last month
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>${gtmMetrics.avgCostPerHire.value.toLocaleString()}</MetricValue>
            <MetricLabel>Avg Cost per Hire</MetricLabel>
            <MetricChange positive={gtmMetrics.avgCostPerHire.change < 0}>
              {gtmMetrics.avgCostPerHire.change < 0 ? "↘" : "↗"}{" "}
              {Math.abs(gtmMetrics.avgCostPerHire.change)}% vs target
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>{gtmMetrics.fillRate.value}%</MetricValue>
            <MetricLabel>Fill Rate</MetricLabel>
            <MetricChange positive={gtmMetrics.fillRate.change > 0}>
              {gtmMetrics.fillRate.change > 0 ? "↗" : "↘"} {Math.abs(gtmMetrics.fillRate.change)}%
              improvement
            </MetricChange>
          </MetricCard>

          <MetricCard>
            <MetricValue>{gtmMetrics.responseRate.value}%</MetricValue>
            <MetricLabel>Response Rate</MetricLabel>
            <MetricChange positive={gtmMetrics.responseRate.change > 0}>
              {gtmMetrics.responseRate.change > 0 ? "↗" : "↘"}{" "}
              {Math.abs(gtmMetrics.responseRate.change)}% vs industry avg
            </MetricChange>
          </MetricCard>
        </MetricsGrid>

        {/* Risky Jobs Identification */}
        <WidgetCard style={{ marginBottom: "1rem" }}>
          <WidgetHeader>
            <h3>🚨 Risky Jobs Identified</h3>
            <span style={{ fontSize: "12px", color: "#64748B" }}>
              Jobs with low fill probability and high time-to-fill that need immediate attention
            </span>
          </WidgetHeader>
          <WidgetContent>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "0.75rem",
              }}
            >
              {intelligenceInsights.map((insight) => (
                <div
                  key={insight.id}
                  style={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    padding: "0.75rem",
                    background:
                      insight.impact === "critical"
                        ? "#F1F5F9"
                        : insight.impact === "high"
                          ? "#F8F9FA"
                          : "#F8F9FA",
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
                        margin: "0",
                        fontSize: "16px",
                        fontWeight: "600",
                        color:
                          insight.impact === "critical"
                            ? "#EF4444"
                            : insight.impact === "high"
                              ? "#F59E0B"
                              : "#303F9F",
                      }}
                    >
                      {insight.title}
                    </h4>
                    <span
                      style={{
                        fontSize: "12px",
                        padding: "2px 8px",
                        borderRadius: "12px",
                        background: "#E2E8F0",
                        color:
                          insight.impact === "critical"
                            ? "#EF4444"
                            : insight.impact === "high"
                              ? "#F59E0B"
                              : "#64748B",
                      }}
                    >
                      {insight.confidence}% confidence
                    </span>
                  </div>
                  <p style={{ margin: "0 0 0.5rem 0", fontSize: "14px", color: "#64748B" }}>
                    {insight.description}
                  </p>
                  <div
                    style={{
                      background: "#F0F9FF",
                      padding: "0.5rem",
                      borderRadius: "4px",
                      borderLeft: "3px solid #303F9F",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <p
                      style={{
                        margin: "0 0 0.25rem 0",
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#303F9F",
                      }}
                    >
                      Programmatic Intelligence Recommendation:
                    </p>
                    <p style={{ margin: "0", fontSize: "12px", color: "#475569" }}>
                      {insight.recommendation}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                      fontSize: "12px",
                    }}
                  >
                    <div
                      style={{
                        background: "#F8F9FA",
                        padding: "0.5rem",
                        borderRadius: "4px",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      <div style={{ color: "#EF4444", fontWeight: "600" }}>
                        Fill Probability: {insight.fillProbability}%
                      </div>
                      <div style={{ color: "#64748B" }}>
                        Time-to-Fill: {insight.timeToFill} days
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#F8F9FA",
                        padding: "0.5rem",
                        borderRadius: "4px",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      <div style={{ color: "#10B981", fontWeight: "600" }}>
                        Budget: ${insight.budgetRecommendation}
                      </div>
                      <div style={{ color: "#64748B" }}>Expected CPA: ${insight.expectedCPA}</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "12px",
                      color: "#64748B",
                    }}
                  >
                    <span>⏱️ {insight.timeframe}</span>
                    <span style={{ color: "#10B981", fontWeight: "600" }}>
                      💰 {insight.potentialROI} ROI
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: "0.5rem",
                      padding: "0.5rem",
                      background: "#F0F9FF",
                      borderRadius: "4px",
                      border: "1px solid #BAE6FD",
                    }}
                  >
                    <p
                      style={{ margin: "0", fontSize: "12px", color: "#1E40AF", fontWeight: "500" }}
                    >
                      → Generated GTM Trigger: {insight.triggerGenerated}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </WidgetContent>
        </WidgetCard>

        {/* AI Intelligence Analysis */}
        <WidgetCard style={{ marginBottom: "1rem" }}>
          <WidgetHeader>
            <h3>🧠 AI Intelligence Analysis</h3>
            <span style={{ fontSize: "12px", color: "#64748B" }}>
              Why these jobs are risky and what programmatic sponsorship can achieve
            </span>
          </WidgetHeader>
          <WidgetContent>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  background: "#F8F9FA",
                  padding: "0.75rem",
                  borderRadius: "6px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <h4 style={{ margin: "0 0 0.5rem 0", color: "#EF4444", fontSize: "16px" }}>
                  📊 Current State
                </h4>
                <div style={{ fontSize: "13px", color: "#EF4444" }}>
                  <div>• Average Fill Probability: 25%</div>
                  <div>• Average Time-to-Fill: 51 days</div>
                  <div>• Application Gap: 67% below target</div>
                </div>
              </div>
              <div
                style={{
                  background: "#F8F9FA",
                  padding: "0.75rem",
                  borderRadius: "6px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <h4 style={{ margin: "0 0 0.5rem 0", color: "#10B981", fontSize: "16px" }}>
                  🎯 With Programmatic
                </h4>
                <div style={{ fontSize: "13px", color: "#10B981" }}>
                  <div>• Expected Fill Probability: 78%</div>
                  <div>• Expected Time-to-Fill: 26 days</div>
                  <div>• Application Surge: 340% increase</div>
                </div>
              </div>
              <div
                style={{
                  background: "#F8F9FA",
                  padding: "0.75rem",
                  borderRadius: "6px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <h4 style={{ margin: "0 0 0.5rem 0", color: "#F59E0B", fontSize: "16px" }}>
                  💰 ROI Projection
                </h4>
                <div style={{ fontSize: "13px", color: "#F59E0B" }}>
                  <div>• Average CPA: $82</div>
                  <div>• Average CPH: $340</div>
                  <div>• Expected ROI: 310%</div>
                </div>
              </div>
            </div>
          </WidgetContent>
        </WidgetCard>

        {/* Automated vs Manual Trigger Flow */}
        <WidgetCard style={{ marginBottom: "1rem" }}>
          <WidgetHeader>
            <h3>🔄 Automated vs Manual Trigger Flow</h3>
            <span style={{ fontSize: "12px", color: "#64748B" }}>
              How AI intelligence becomes actionable triggers and when manual intervention is needed
            </span>
          </WidgetHeader>
          <WidgetContent>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div
                style={{
                  background: "#F0F9FF",
                  padding: "1rem",
                  borderRadius: "6px",
                  border: "1px solid #303F9F",
                }}
              >
                <h4
                  style={{
                    margin: "0 0 0.75rem 0",
                    color: "#303F9F",
                    fontSize: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  🤖 Automated Triggers
                </h4>
                <div style={{ fontSize: "13px", color: "#475569", lineHeight: "1.5" }}>
                  <div style={{ marginBottom: "0.5rem" }}>
                    <strong>Flow:</strong> AI Intelligence → Risk Analysis → Automatic Trigger
                    Generation
                  </div>
                  <div style={{ marginBottom: "0.75rem" }}>
                    <strong>When:</strong> Jobs with low fill probability (&lt;35%) and high
                    time-to-fill (&gt;30 days)
                  </div>
                  <div style={{ marginBottom: "0.75rem" }}>
                    <strong>Benefits:</strong>
                    <ul style={{ margin: "0.25rem 0 0 1rem", padding: "0" }}>
                      <li>Instant response to risky jobs</li>
                      <li>Consistent budget allocation</li>
                      <li>No human delay</li>
                      <li>Data-driven decisions</li>
                    </ul>
                  </div>
                  <div
                    style={{
                      background: "#F8F9FA",
                      padding: "0.5rem",
                      borderRadius: "4px",
                      fontSize: "12px",
                    }}
                  >
                    <strong>Example:</strong> Senior Software Engineer (23% fill probability) → AI
                    generates trigger → $1,200 budget allocated
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "#F8F9FA",
                  padding: "1rem",
                  borderRadius: "6px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <h4
                  style={{
                    margin: "0 0 0.75rem 0",
                    color: "#1E40AF",
                    fontSize: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  👤 Manual Triggers
                </h4>
                <div style={{ fontSize: "13px", color: "#475569", lineHeight: "1.5" }}>
                  <div style={{ marginBottom: "0.5rem" }}>
                    <strong>Flow:</strong> Business Need → Human Decision → Manual Trigger Creation
                  </div>
                  <div style={{ marginBottom: "0.75rem" }}>
                    <strong>When:</strong>
                    <ul style={{ margin: "0.25rem 0 0 1rem", padding: "0" }}>
                      <li>Client urgency override</li>
                      <li>New client onboarding</li>
                      <li>Business relationship priority</li>
                      <li>No historical data available</li>
                    </ul>
                  </div>
                  <div style={{ marginBottom: "0.75rem" }}>
                    <strong>Benefits:</strong>
                    <ul style={{ margin: "0.25rem 0 0 1rem", padding: "0" }}>
                      <li>Human judgment for edge cases</li>
                      <li>Business relationship management</li>
                      <li>Flexibility for unique situations</li>
                      <li>Learning for future automation</li>
                    </ul>
                  </div>
                  <div
                    style={{
                      background: "#F8F9FA",
                      padding: "0.5rem",
                      borderRadius: "4px",
                      fontSize: "12px",
                    }}
                  >
                    <strong>Example:</strong> Client requests immediate support → Recruiter creates
                    manual trigger → $900 budget allocated
                  </div>
                </div>
              </div>
            </div>
          </WidgetContent>
        </WidgetCard>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "1rem",
            marginBottom: "4rem",
            height: "1110px",
          }}
        >
          {/* Sponsorship Recommendations - Left Column (2 rows) */}
          <WidgetCard style={{ gridRow: "1 / 3", height: "100%" }}>
            <WidgetHeader>
              <h3>🎯 Sponsorship Recommendations</h3>
              <span style={{ fontSize: "12px", color: "#64748B" }}>
                AI-generated budget allocation and campaign recommendations for each risky job
              </span>
            </WidgetHeader>
            <WidgetContent>
              <TriggerGrid>
                {filteredTriggers.map((trigger) => (
                  <TriggerCard key={trigger.id}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "1rem",
                      }}
                    >
                      <div>
                        <h4
                          style={{ margin: "0 0 0.25rem 0", fontSize: "16px", fontWeight: "600" }}
                        >
                          {trigger.jobTitle}
                        </h4>
                        <p style={{ margin: "0", fontSize: "14px", color: "#64748B" }}>
                          {trigger.location} • {trigger.client}
                        </p>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: "0.5rem",
                          alignItems: "center",
                          flexWrap: "wrap",
                        }}
                      >
                        <TriggerType type={trigger.type}>
                          {trigger.type === "automated" ? "🤖 AUTOMATED" : "👤 MANUAL"}
                        </TriggerType>
                        <TriggerPriority priority={trigger.priority}>
                          {trigger.priority.toUpperCase()}
                        </TriggerPriority>
                        <TriggerStatus status={trigger.status}>
                          {trigger.status.toUpperCase()}
                        </TriggerStatus>
                      </div>
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                      <div style={{ fontSize: "14px", color: "#4A5568", marginBottom: "0.5rem" }}>
                        <strong>Confidence:</strong> {trigger.confidence}%
                      </div>
                      <div style={{ fontSize: "14px", color: "#64748B", marginBottom: "0.5rem" }}>
                        {trigger.reason}
                      </div>

                      {trigger.fillProbability && (
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "0.5rem",
                            marginBottom: "0.75rem",
                            fontSize: "12px",
                          }}
                        >
                          <div
                            style={{
                              background: "#F8F9FA",
                              padding: "0.5rem",
                              borderRadius: "4px",
                              border: "1px solid #E2E8F0",
                            }}
                          >
                            <div style={{ color: "#EF4444", fontWeight: "600" }}>
                              Fill Probability: {trigger.fillProbability}%
                            </div>
                            <div style={{ color: "#64748B" }}>
                              Time-to-Fill: {trigger.timeToFill} days
                            </div>
                          </div>
                          <div
                            style={{
                              background: "#F8F9FA",
                              padding: "0.5rem",
                              borderRadius: "4px",
                              border: "1px solid #E2E8F0",
                            }}
                          >
                            <div style={{ color: "#10B981", fontWeight: "600" }}>
                              Expected CPA: ${trigger.expectedCPA}
                            </div>
                            <div style={{ color: "#64748B" }}>
                              Expected CPH: ${trigger.expectedCPH}
                            </div>
                          </div>
                        </div>
                      )}
                      <div style={{ fontSize: "12px", color: "#A0AEC0", fontStyle: "italic" }}>
                        {trigger.type === "automated"
                          ? `🤖 Generated by: ${trigger.automationSource}`
                          : `👤 Created by: ${trigger.createdBy}`}
                      </div>

                      {trigger.type === "automated" && trigger.intelligenceSource && (
                        <div
                          style={{
                            marginTop: "0.5rem",
                            padding: "0.5rem",
                            background: "#F0F9FF",
                            borderRadius: "4px",
                            border: "1px solid #DBEAFE",
                          }}
                        >
                          <p
                            style={{
                              margin: "0",
                              fontSize: "12px",
                              color: "#1E40AF",
                              fontWeight: "500",
                            }}
                          >
                            🧠 AI Intelligence → Automated Trigger: {trigger.intelligenceSource}
                          </p>
                        </div>
                      )}

                      {trigger.type === "manual" && trigger.manualReason && (
                        <div
                          style={{
                            marginTop: "0.5rem",
                            padding: "0.5rem",
                            background: "#F8F9FA",
                            borderRadius: "4px",
                            border: "1px solid #E2E8F0",
                          }}
                        >
                          <p
                            style={{
                              margin: "0",
                              fontSize: "12px",
                              color: "#64748B",
                              fontWeight: "500",
                            }}
                          >
                            👤 Manual Override: {trigger.manualReason}
                          </p>
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "1rem",
                        marginBottom: "1rem",
                      }}
                    >
                      <div>
                        <div
                          style={{ fontSize: "12px", color: "#64748B", marginBottom: "0.25rem" }}
                        >
                          Recommended Budget
                        </div>
                        <div style={{ fontSize: "16px", fontWeight: "600", color: "#1A202C" }}>
                          ${trigger.recommendedBudget}
                        </div>
                      </div>
                      <div>
                        <div
                          style={{ fontSize: "12px", color: "#64748B", marginBottom: "0.25rem" }}
                        >
                          Est. Fills
                        </div>
                        <div style={{ fontSize: "16px", fontWeight: "600", color: "#1A202C" }}>
                          {trigger.estimatedFills}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ fontSize: "12px", color: "#64748B" }}>
                        <div>Activate in {trigger.daysToActivate} days</div>
                        <div style={{ fontSize: "11px", color: "#A0AEC0", marginTop: "2px" }}>
                          🔗 Auto-syncs to Programmatic
                        </div>
                      </div>
                      <ActionButton
                        priority={trigger.priority}
                        disabled={trigger.status === "active"}
                      >
                        {trigger.status === "active"
                          ? "✓ Sent to Programmatic"
                          : "Send to Programmatic"}
                      </ActionButton>
                    </div>
                  </TriggerCard>
                ))}
              </TriggerGrid>
            </WidgetContent>
          </WidgetCard>

          {/* Active Campaign Performance - Top Right */}
          <WidgetCard style={{ height: "550px" }}>
            <WidgetHeader>
              <h3>📊 Active Campaign Performance</h3>
              <span style={{ fontSize: "12px", color: "#64748B" }}>
                Real-time performance tracking of programmatic campaigns launched from
                recommendations
              </span>
            </WidgetHeader>
            <WidgetContent>
              <CampaignGrid>
                {activeCampaigns.map((campaign) => (
                  <CampaignCard key={campaign.id}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "0.75rem",
                      }}
                    >
                      <div>
                        <h5
                          style={{ margin: "0 0 0.25rem 0", fontSize: "14px", fontWeight: "600" }}
                        >
                          {campaign.jobTitle}
                        </h5>
                        <p style={{ margin: "0", fontSize: "12px", color: "#64748B" }}>
                          {campaign.location}
                        </p>
                      </div>
                      <StatusBadge status={campaign.status}>
                        {campaign.status.toUpperCase()}
                      </StatusBadge>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "0.5rem",
                        marginBottom: "0.75rem",
                        fontSize: "12px",
                      }}
                    >
                      <div>
                        <span style={{ color: "#64748B" }}>Budget:</span> ${campaign.budget}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>Spent:</span> ${campaign.spent}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>Applications:</span>{" "}
                        {campaign.applications}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>Qualified:</span> {campaign.qualified}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>Interviews:</span> {campaign.interviews}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>Hires:</span> {campaign.hires}
                      </div>
                    </div>

                    <div
                      style={{
                        marginBottom: "0.5rem",
                        fontSize: "11px",
                        color: "#A0AEC0",
                        fontStyle: "italic",
                      }}
                    >
                      🎯 Triggered by: {campaign.triggerSource} • {campaign.triggeredDate}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ fontSize: "12px" }}>
                        <span style={{ color: "#64748B" }}>Cost/Hire:</span>
                        <span style={{ fontWeight: "600", marginLeft: "0.25rem" }}>
                          {campaign.costPerHire > 0 ? `$${campaign.costPerHire}` : "N/A"}
                        </span>
                      </div>
                      <PerformanceIndicator performance={campaign.performance}>
                        {campaign.performance.toUpperCase()}
                      </PerformanceIndicator>
                    </div>
                  </CampaignCard>
                ))}
              </CampaignGrid>
            </WidgetContent>
          </WidgetCard>

          {/* Budget Optimization & ROI Analysis - Bottom Right */}
          <WidgetCard style={{ height: "550px" }}>
            <WidgetHeader>
              <h3>💰 Budget Optimization & ROI Analysis</h3>
              <span style={{ fontSize: "12px", color: "#64748B" }}>
                Continuous optimization of budget allocation based on campaign performance and ROI
              </span>
            </WidgetHeader>
            <WidgetContent>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {budgetOptimization.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "0.75rem",
                      background: "#F8F9FA",
                      borderRadius: "6px",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "0.25rem",
                      }}
                    >
                      <h5 style={{ margin: "0", fontSize: "16px", fontWeight: "600" }}>
                        {item.category}
                      </h5>
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: item.adjustment.includes("+")
                            ? "#10B981"
                            : item.adjustment.includes("-")
                              ? "#EF4444"
                              : "#64748B",
                        }}
                      >
                        {item.adjustment}
                      </span>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: "0.5rem",
                        marginBottom: "0.25rem",
                        fontSize: "14px",
                      }}
                    >
                      <div>
                        <span style={{ color: "#64748B" }}>Current:</span> $
                        {item.currentSpend.toLocaleString()}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>Recommended:</span> $
                        {item.recommendedSpend.toLocaleString()}
                      </div>
                      <div>
                        <span style={{ color: "#64748B" }}>ROI:</span> {item.roi}%
                      </div>
                    </div>

                    <div style={{ fontSize: "12px", color: "#64748B" }}>{item.reason}</div>
                  </div>
                ))}
              </div>
            </WidgetContent>
          </WidgetCard>
        </div>
      </ProgrammaticIntelligenceContent>
    </ProgrammaticIntelligenceContainer>
  );
};

export default ProgrammaticIntelligence;
