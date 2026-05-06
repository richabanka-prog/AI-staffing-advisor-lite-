import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Slider,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Chip,
  Alert,
  Paper,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Collapse,
} from "@mui/material";
import {
  TrendingUp,
  People,
  AttachMoney,
  Schedule,
  Assessment,
  Info,
  PlayArrow,
  Refresh,
  Download,
  HelpOutline,
  Tune,
  ExpandMore,
  ExpandLess,
} from "@mui/icons-material";
import { formatNumber, formatCurrency } from "@joveo/react-iris";
import jsPDF from "jspdf";
import "jspdf-autotable";
import Chart from "../../../../components/common/Chart";

// Historical data for candidate pool analysis and hiring funnel conversion rates
const INDUSTRY_BENCHMARKS = {
  Technology: {
    avgCPA: 85,
    avgCPH: 1200,
    conversionRate: 0.12,
    timeToFill: 35,
    avgBillRate: 85,
    avgPayRate: 65,
    avgMarkup: 30.8,
    winRate: 0.65,
    // Hiring funnel conversion rates (based on historical ATS data)
    funnelConversion: {
      sourcing: 0.25, // 25% of sourced candidates move to screening
      screening: 0.4, // 40% of screened candidates move to interview
      interview: 0.3, // 30% of interviewed candidates get hired
      overall: 0.03, // Overall sourcing to hire rate (2.5% * 40% * 30%)
    },
    // Time spent in each stage (days)
    stageTimelines: {
      sourcing: 14,
      screening: 7,
      interview: 14,
      total: 35,
    },
    // Active candidate pool characteristics
    candidatePool: {
      avgPoolSize: 800, // Average active candidates per job type in this industry (reduced for realistic shortages)
      poolQuality: 0.65, // Quality score of active candidates
      poolEngagement: 0.45, // Engagement rate of active candidates
    },
  },
  Healthcare: {
    avgCPA: 95,
    avgCPH: 1400,
    conversionRate: 0.08,
    timeToFill: 42,
    avgBillRate: 45,
    avgPayRate: 35,
    avgMarkup: 28.6,
    winRate: 0.58,
    funnelConversion: {
      sourcing: 0.2,
      screening: 0.35,
      interview: 0.25,
      overall: 0.0175,
    },
    stageTimelines: {
      sourcing: 18,
      screening: 10,
      interview: 14,
      total: 42,
    },
    candidatePool: {
      avgPoolSize: 400, // Healthcare has smaller pools due to specialization
      poolQuality: 0.7,
      poolEngagement: 0.55,
    },
  },
  Finance: {
    avgCPA: 110,
    avgCPH: 1600,
    conversionRate: 0.1,
    timeToFill: 38,
    avgBillRate: 95,
    avgPayRate: 72,
    avgMarkup: 31.9,
    winRate: 0.52,
    funnelConversion: {
      sourcing: 0.22,
      screening: 0.38,
      interview: 0.28,
      overall: 0.023,
    },
    stageTimelines: {
      sourcing: 16,
      screening: 8,
      interview: 14,
      total: 38,
    },
    candidatePool: {
      avgPoolSize: 300, // Finance has very specialized, smaller pools
      poolQuality: 0.75,
      poolEngagement: 0.4,
    },
  },
  Manufacturing: {
    avgCPA: 75,
    avgCPH: 1100,
    conversionRate: 0.15,
    timeToFill: 28,
    avgBillRate: 32,
    avgPayRate: 25,
    avgMarkup: 28.0,
    winRate: 0.72,
    funnelConversion: {
      sourcing: 0.3,
      screening: 0.45,
      interview: 0.35,
      overall: 0.047,
    },
    stageTimelines: {
      sourcing: 10,
      screening: 6,
      interview: 12,
      total: 28,
    },
    candidatePool: {
      avgPoolSize: 1200, // Manufacturing has larger pools but still realistic
      poolQuality: 0.6,
      poolEngagement: 0.65,
    },
  },
  Retail: {
    avgCPA: 65,
    avgCPH: 900,
    conversionRate: 0.18,
    timeToFill: 25,
    avgBillRate: 22,
    avgPayRate: 18,
    avgMarkup: 22.2,
    winRate: 0.78,
    funnelConversion: {
      sourcing: 0.35,
      screening: 0.5,
      interview: 0.4,
      overall: 0.07,
    },
    stageTimelines: {
      sourcing: 8,
      screening: 5,
      interview: 12,
      total: 25,
    },
    candidatePool: {
      avgPoolSize: 2000, // Retail has good pools but not unlimited
      poolQuality: 0.55,
      poolEngagement: 0.7,
    },
  },
};

const LOCATION_MULTIPLIERS = {
  "New York, NY": 1.3,
  "San Francisco, CA": 1.4,
  "Los Angeles, CA": 1.2,
  "Chicago, IL": 1.1,
  "Austin, TX": 1.0,
  "Atlanta, GA": 0.9,
  "Jacksonville, FL": 0.88,
  "Phoenix, AZ": 0.85,
  Remote: 0.8,
};

const SENIORITY_MULTIPLIERS = {
  "Entry Level": 0.7,
  "Mid Level": 1.0,
  "Senior Level": 1.4,
  Executive: 2.2,
};

const COMPANY_SIZE_MULTIPLIERS = {
  "Startup (1-50)": 0.8,
  "Small (51-200)": 0.9,
  "Medium (201-1000)": 1.0,
  "Large (1001-5000)": 1.2,
  "Enterprise (5000+)": 1.4,
};

const ScenarioPlanner = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [scenarioType, setScenarioType] = useState("new"); // "new" or "existing"
  const [currentStep, setCurrentStep] = useState(1); // 1 = Input, 2 = Results
  const [showMethodology, setShowMethodology] = useState(false);
  const [isAdvancedMode, setIsAdvancedMode] = useState(false); // Basic/Advanced mode toggle
  const [isExportingPDF, setIsExportingPDF] = useState(false); // PDF export loading state

  // Input parameters - focused on candidate pool analysis
  const [inputs, setInputs] = useState({
    // Basic job requirements
    jobTitle: "Forklift Operator",
    industry: "Manufacturing",
    location: "Jacksonville, FL",
    seniority: "Entry Level",
    companySize: "Medium (201-1000)",
    numberOfPositions: 10,
    timeToFillTarget: 30,

    // Client details
    clientName: "",
    brandPresence: "Medium", // Low, Medium, High
    applicationComplexity: "Medium", // Simple, Medium, Complex
    hiringProcessComplexity: "Medium", // Simple, Medium, Complex

    // Candidate pool analysis - now auto-calculated from data

    // Hiring funnel parameters (NEW)
    sourcingConversionRate: 0, // Will use historical data
    screeningConversionRate: 0, // Will use historical data
    interviewConversionRate: 0, // Will use historical data

    // Dynamic parameters for results page (NEW)
    recruitersAssigned: 3, // This will be adjustable via slider
    desiredTimeToHire: 30, // This will be adjustable via slider

    // Revenue & Profitability (simplified)
    billRate: 0, // 0 = use market rate
    payRate: 0, // 0 = use market rate
    contractType: "Contract", // Contract, Permanent
    contractDuration: 12, // months for contract roles

    // Historical data (for existing clients)
    historicalCPA: 0,
    historicalCPH: 0,
    historicalConversionRate: 0,
    historicalTimeToFill: 0,

    // Budget and goals
    totalBudget: 50000,
    targetCPA: 0,
    targetCPH: 0,

    // Advanced settings
    useProgrammatic: false, // Now determined by candidate pool analysis
    talentPoolSize: "Medium", // Small, Medium, Large
    urgency: "Normal", // Low, Normal, High, Critical
    competitiveLevel: "Medium", // Low, Medium, High
  });

  // Results state
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // UI state for collapsible sections
  const [showFunnel, setShowFunnel] = useState(false);
  const [showFinancials, setShowFinancials] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showMainGrid, setShowMainGrid] = useState(true);
  const [showTabs, setShowTabs] = useState(true);

  // New candidate pool analysis calculation engine
  // Unified calculation function used by both initial calculation and recalculation
  const performCalculation = (inputsToUse) => {
    const benchmark = INDUSTRY_BENCHMARKS[inputsToUse.industry];
    const locationMultiplier = LOCATION_MULTIPLIERS[inputsToUse.location] || 1.0;
    const seniorityMultiplier = SENIORITY_MULTIPLIERS[inputsToUse.seniority] || 1.0;
    const companySizeMultiplier = COMPANY_SIZE_MULTIPLIERS[inputsToUse.companySize] || 1.0;

    // STEP 1: CANDIDATE POOL ANALYSIS
    // Calculate active candidate pool size based on job type, location, and industry
    let activeCandidatePool = Math.round(
      benchmark.candidatePool.avgPoolSize *
        locationMultiplier *
        (inputsToUse.seniority === "Entry Level"
          ? 1.5
          : inputsToUse.seniority === "Mid Level"
            ? 1.0
            : inputsToUse.seniority === "Senior Level"
              ? 0.6
              : 0.3)
    );

    // Apply data-driven quality and engagement filters with market conditions
    const poolQuality = benchmark.candidatePool.poolQuality;
    const poolEngagement = benchmark.candidatePool.poolEngagement;

    // Market condition adjustments
    const marketConditions =
      inputsToUse.competitiveLevel === "High"
        ? 0.8
        : inputsToUse.competitiveLevel === "Low"
          ? 1.2
          : 1.0;

    // Urgency impact on pool availability
    const urgencyImpact =
      inputsToUse.urgency === "Critical"
        ? 0.7
        : inputsToUse.urgency === "High"
          ? 0.85
          : inputsToUse.urgency === "Low"
            ? 1.1
            : 1.0;

    // Brand presence impact on candidate attraction
    const brandImpact =
      inputsToUse.brandPresence === "High"
        ? 1.15
        : inputsToUse.brandPresence === "Low"
          ? 0.85
          : 1.0;

    const effectivePoolSize = Math.round(
      activeCandidatePool *
        poolQuality *
        poolEngagement *
        marketConditions *
        urgencyImpact *
        brandImpact
    );

    // STEP 2: HIRING FUNNEL ANALYSIS
    // Use historical conversion rates from ATS data
    const funnelRates = benchmark.funnelConversion;
    const stageTimelines = benchmark.stageTimelines;

    // STEP 2.5: CALCULATE DYNAMIC FACTORS FIRST (needed for pool utilization)
    // Calculate recruiter efficiency
    const positionsPerRecruiter =
      inputsToUse.seniority === "Entry Level"
        ? 15
        : inputsToUse.seniority === "Mid Level"
          ? 10
          : inputsToUse.seniority === "Senior Level"
            ? 6
            : 3;
    const baseRecruitersNeeded = Math.ceil(inputsToUse.numberOfPositions / positionsPerRecruiter);
    const recruiterEfficiencyFactor = inputsToUse.recruitersAssigned / baseRecruitersNeeded;

    // Calculate timeline stress
    const baseTimeToFill = stageTimelines.total;
    const timelineStress = baseTimeToFill / inputsToUse.desiredTimeToHire;

    // STEP 2.6: DYNAMIC POOL UTILIZATION CALCULATION
    // Base pool utilization rate
    let poolUtilizationRate = 0.6; // Base: 60% of pool is immediately available

    // Timeline impact: Shorter timelines reduce pool utilization
    if (timelineStress > 1.5) {
      poolUtilizationRate *= 0.7; // 30% reduction for very aggressive timelines
    } else if (timelineStress > 1.2) {
      poolUtilizationRate *= 0.85; // 15% reduction for aggressive timelines
    } else if (timelineStress < 0.8) {
      poolUtilizationRate *= 1.15; // 15% improvement for comfortable timelines
    }

    // Recruiter efficiency impact: More recruiters improve pool utilization
    if (recruiterEfficiencyFactor > 1.5) {
      poolUtilizationRate *= 1.2; // 20% improvement for over-staffed scenarios
    } else if (recruiterEfficiencyFactor > 1.0) {
      poolUtilizationRate *= 1.1; // 10% improvement for well-staffed scenarios
    } else if (recruiterEfficiencyFactor < 0.7) {
      poolUtilizationRate *= 0.8; // 20% reduction for under-staffed scenarios
    } else if (recruiterEfficiencyFactor < 0.9) {
      poolUtilizationRate *= 0.9; // 10% reduction for slightly under-staffed scenarios
    }

    // Cap the pool utilization rate at reasonable bounds
    poolUtilizationRate = Math.min(0.9, Math.max(0.3, poolUtilizationRate));

    console.log(`🎯 Dynamic Pool Utilization:`, {
      baseUtilization: 0.6,
      timelineStress: timelineStress.toFixed(2),
      recruiterEfficiency: recruiterEfficiencyFactor.toFixed(2),
      finalUtilization: poolUtilizationRate.toFixed(3),
      effectivePoolSize,
      availableAfterUtilization: Math.floor(effectivePoolSize * poolUtilizationRate),
    });

    const availablePoolSize = Math.floor(effectivePoolSize * poolUtilizationRate);
    const candidatesFromPool = Math.floor(availablePoolSize * funnelRates.overall);

    // STEP 3: SHORTAGE ANALYSIS
    const positionsFromPool = Math.min(candidatesFromPool, inputsToUse.numberOfPositions);
    const shortage = Math.max(0, inputsToUse.numberOfPositions - positionsFromPool);
    const shortagePercentage = (shortage / inputsToUse.numberOfPositions) * 100;

    // STEP 4: SCENARIO CLASSIFICATION & PROGRAMMATIC NEED DETERMINATION
    let scenarioType = "";
    let programmaticThreshold = 0;
    let scenarioDescription = "";

    if (shortagePercentage === 0) {
      scenarioType = "POOL_SUFFICIENT";
      scenarioDescription =
        "Your candidate pool can fulfill all positions without external sourcing";
      programmaticThreshold = 0;
    } else if (shortagePercentage <= 20) {
      scenarioType = "MINOR_SHORTAGE";
      scenarioDescription = "Small gap in candidate pool - minimal programmatic advertising needed";
      programmaticThreshold = 20;
    } else if (shortagePercentage <= 50) {
      scenarioType = "MODERATE_SHORTAGE";
      scenarioDescription = "Significant pool gap - moderate programmatic campaign required";
      programmaticThreshold = 50;
    } else if (shortagePercentage <= 80) {
      scenarioType = "MAJOR_SHORTAGE";
      scenarioDescription = "Large pool deficit - extensive programmatic advertising essential";
      programmaticThreshold = 80;
    } else {
      scenarioType = "CRITICAL_SHORTAGE";
      scenarioDescription = "Severe pool shortage - aggressive programmatic strategy required";
      programmaticThreshold = 100;
    }

    const needsProgrammatic = shortage > 0;

    // STEP 5: CALCULATE SOURCING REQUIREMENTS FOR SHORTAGE
    let candidatesToSource = 0;
    let applicationsNeeded = 0;
    let programmaticBudget = 0;
    let estimatedCPA = 0;
    let estimatedCPH = 0;

    if (needsProgrammatic) {
      // Calculate how many candidates need to be sourced externally
      candidatesToSource = Math.ceil(shortage / funnelRates.overall);

      // Calculate applications needed (considering conversion from application to sourced candidate)
      applicationsNeeded = Math.ceil(candidatesToSource / 0.15); // 15% application to sourced conversion

      // Calculate costs
      estimatedCPA =
        benchmark.avgCPA * locationMultiplier * seniorityMultiplier * companySizeMultiplier;
      estimatedCPH =
        benchmark.avgCPH * locationMultiplier * seniorityMultiplier * companySizeMultiplier;
      programmaticBudget = applicationsNeeded * estimatedCPA;
    }

    // STEP 6: TIMELINE ADJUSTMENT CALCULATION
    // Adjust based on recruiter capacity
    const timeAdjustmentFromRecruiters =
      recruiterEfficiencyFactor >= 1
        ? Math.max(0.7, 1 / recruiterEfficiencyFactor)
        : 1 + (1 - recruiterEfficiencyFactor) * 0.5;

    const adjustedTimeToFill = Math.round(baseTimeToFill * timeAdjustmentFromRecruiters);
    const actualTimeToFill = Math.max(inputsToUse.desiredTimeToHire, adjustedTimeToFill);

    // STEP 8: STAGE-WISE BREAKDOWN
    const sourcingTime = Math.ceil(actualTimeToFill * 0.4);
    const screeningTime = Math.ceil(actualTimeToFill * 0.3);
    const interviewTime = Math.ceil(actualTimeToFill * 0.3);

    // STEP 9: CONFIDENCE AND RISK ASSESSMENT
    let confidenceScore = 85; // Base confidence

    // Adjust based on candidate pool adequacy
    if (shortagePercentage > 50) confidenceScore -= 20;
    else if (shortagePercentage > 25) confidenceScore -= 10;

    // Adjust based on timeline stress
    if (timelineStress > 1.5) confidenceScore -= 15;
    else if (timelineStress > 1.2) confidenceScore -= 8;

    // Adjust based on recruiter capacity
    if (recruiterEfficiencyFactor < 0.8) confidenceScore -= 10;

    confidenceScore = Math.max(25, Math.min(95, confidenceScore));

    // STEP 10: RISK LEVEL DETERMINATION
    let riskLevel = "Low";
    if (shortagePercentage > 40 || timelineStress > 1.4 || recruiterEfficiencyFactor < 0.7) {
      riskLevel = "High";
    } else if (shortagePercentage > 20 || timelineStress > 1.2 || recruiterEfficiencyFactor < 0.9) {
      riskLevel = "Medium";
    }

    return {
      // Candidate Pool Analysis
      activeCandidatePool,
      effectivePoolSize,
      availablePoolSize, // Add this to show utilization impact
      poolUtilizationRate: Math.round(poolUtilizationRate * 1000) / 1000, // Show dynamic utilization rate
      candidatesFromPool: positionsFromPool,
      originalCandidatesFromPool: candidatesFromPool, // Store uncapped value for recalculation
      shortage,
      shortagePercentage: Math.round(shortagePercentage),

      // Scenario Classification
      scenarioType,
      scenarioDescription,
      programmaticThreshold,

      // Funnel Analysis
      funnelConversion: {
        sourcing: (funnelRates.sourcing * 100).toFixed(1),
        screening: (funnelRates.screening * 100).toFixed(1),
        interview: (funnelRates.interview * 100).toFixed(1),
        overall: (funnelRates.overall * 100).toFixed(1),
      },

      // Sourcing Requirements
      candidatesToSource,
      applicationsNeeded,
      needsProgrammatic,

      // Cost metrics (only if programmatic needed)
      estimatedCPA: Math.round(estimatedCPA),
      estimatedCPH: Math.round(estimatedCPH),
      programmaticBudget: Math.round(programmaticBudget),
      totalSpend: Math.round(programmaticBudget),

      // Staffing metrics (dynamic)
      baseRecruitersNeeded,
      recruitersAssigned: inputsToUse.recruitersAssigned,
      recruiterEfficiencyFactor: recruiterEfficiencyFactor.toFixed(2),
      positionsPerRecruiter,

      // Timeline metrics (dynamic)
      baseTimeToFill,
      desiredTimeToHire: inputsToUse.desiredTimeToHire,
      actualTimeToFill,
      timelineStress: timelineStress.toFixed(2),
      sourcingTime,
      screeningTime,
      interviewTime,

      // Stage-wise candidate requirements
      candidatesNeededSourcing: Math.ceil(inputsToUse.numberOfPositions / funnelRates.sourcing),
      candidatesNeededScreening: Math.ceil(
        inputsToUse.numberOfPositions / (funnelRates.sourcing * funnelRates.screening)
      ),
      candidatesNeededInterview: Math.ceil(
        inputsToUse.numberOfPositions /
          (funnelRates.sourcing * funnelRates.screening * funnelRates.interview)
      ),

      // Business Intelligence
      confidenceScore: Math.round(confidenceScore),
      riskLevel,

      // Recommendations
      talentPoolAdequacy:
        shortagePercentage < 10 ? "Sufficient" : shortagePercentage < 30 ? "Moderate" : "Limited",

      // Basic rate info (for reference)
      billRate: Math.round(benchmark.avgBillRate * locationMultiplier * seniorityMultiplier),
      payRate: Math.round(benchmark.avgPayRate * locationMultiplier * seniorityMultiplier),
    };
  };

  // Initial calculation function
  const calculateScenario = () => {
    setIsCalculating(true);

    // Simulate API delay for ATS data retrieval
    setTimeout(() => {
      const calculationResults = performCalculation(inputs);
      setResults(calculationResults);
      setIsCalculating(false);
      setCurrentStep(2); // Move to results page
    }, 2000);
  };

  const handleInputChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));

    // If we're on the results page and changing dynamic parameters, recalculate immediately
    if (
      currentStep === 2 &&
      results &&
      (field === "recruitersAssigned" ||
        field === "desiredTimeToHire" ||
        field === "numberOfPositions")
    ) {
      // Trigger immediate recalculation for dynamic parameters
      setTimeout(() => {
        recalculateDynamicResults(field, value);
      }, 100);
    }
  };

  // Function to perform fresh recalculation using the unified calculation logic
  const recalculateDynamicResults = (changedField, newValue) => {
    if (!results) return;

    console.log(`🔄 UNIFIED RECALCULATION due to ${changedField} change:`, newValue);

    // Show brief loading state for recalculation
    setIsCalculating(true);

    // Create updated inputs with the new value
    const updatedInputs = { ...inputs, [changedField]: newValue };

    console.log(`📋 Current inputs:`, inputs);
    console.log(`📋 Updated inputs:`, updatedInputs);

    // Use the same unified calculation function as initial calculation
    setTimeout(() => {
      const freshResults = performCalculation(updatedInputs);

      console.log(`📊 UNIFIED CALCULATION RESULTS:`, {
        shortage: freshResults.shortage,
        shortagePercentage: freshResults.shortagePercentage,
        needsProgrammatic: freshResults.needsProgrammatic,
        programmaticBudget: freshResults.programmaticBudget,
        timelineStress: freshResults.timelineStress,
        recruiterEfficiencyFactor: freshResults.recruiterEfficiencyFactor,
      });

      // Update results with the fresh calculation
      setResults(freshResults);
      setIsCalculating(false);
    }, 500); // Brief delay to show calculation is happening
  };

  // Generate scenario analysis data for charts
  const generateScenarioAnalysis = () => {
    if (!results) return null;

    // 1. Recruiter Impact Analysis (1-15 recruiters)
    const recruiterAnalysis = [];
    for (let recruiters = 1; recruiters <= 15; recruiters++) {
      const testInputs = { ...inputs, recruitersAssigned: recruiters };
      const testResults = performCalculation(testInputs);
      recruiterAnalysis.push({
        recruiters,
        budget: testResults.programmaticBudget,
        shortage: testResults.shortage,
        utilization: testResults.poolUtilizationRate,
        efficiency: testResults.recruiterEfficiencyFactor,
      });
    }

    // 2. Timeline Impact Analysis (7-90 days)
    const timelineAnalysis = [];
    for (let days = 7; days <= 90; days += 3) {
      const testInputs = { ...inputs, desiredTimeToHire: days };
      const testResults = performCalculation(testInputs);
      timelineAnalysis.push({
        days,
        budget: testResults.programmaticBudget,
        shortage: testResults.shortage,
        stress: parseFloat(testResults.timelineStress),
        utilization: testResults.poolUtilizationRate,
      });
    }

    // 3. Position Volume Analysis (10-200 positions)
    const positionAnalysis = [];
    for (let positions = 10; positions <= 200; positions += 10) {
      const testInputs = { ...inputs, numberOfPositions: positions };
      const testResults = performCalculation(testInputs);
      positionAnalysis.push({
        positions,
        budget: testResults.programmaticBudget,
        shortage: testResults.shortage,
        shortagePercent: testResults.shortagePercentage,
      });
    }

    return {
      recruiterAnalysis,
      timelineAnalysis,
      positionAnalysis,
    };
  };

  // Generate chart configurations
  const generateChartConfigs = (analysisData) => {
    if (!analysisData) return {};

    // 1. Recruiter Diminishing Returns Chart
    const recruiterChart = {
      chart: { type: "line", height: 300 },
      title: { text: "Recruiter Impact Analysis", style: { fontSize: "16px" } },
      subtitle: { text: "Shows diminishing returns of adding more recruiters" },
      xAxis: {
        title: { text: "Number of Recruiters" },
        categories: analysisData.recruiterAnalysis.map((d) => d.recruiters),
      },
      yAxis: [
        {
          title: { text: "Programmatic Budget ($)", style: { color: "#1e40af" } },
          labels: { style: { color: "#1e40af" } },
        },
        {
          title: { text: "Pool Utilization (%)", style: { color: "#059669" } },
          labels: { style: { color: "#059669" } },
          opposite: true,
        },
      ],
      series: [
        {
          name: "Programmatic Budget",
          data: analysisData.recruiterAnalysis.map((d) => d.budget),
          color: "#1e40af",
          yAxis: 0,
          marker: { enabled: true, radius: 4 },
        },
        {
          name: "Pool Utilization",
          data: analysisData.recruiterAnalysis.map((d) => Math.round(d.utilization * 100)),
          color: "#059669",
          yAxis: 1,
          marker: { enabled: true, radius: 4 },
        },
      ],
      plotOptions: {
        line: { marker: { enabled: true } },
      },
      legend: { enabled: true },
    };

    // 2. Timeline Impact Chart
    const timelineChart = {
      chart: { type: "area", height: 300 },
      title: { text: "Timeline Impact Analysis", style: { fontSize: "16px" } },
      subtitle: { text: "How timeline changes affect budget requirements" },
      xAxis: {
        title: { text: "Days to Fill" },
        categories: analysisData.timelineAnalysis.map((d) => d.days),
      },
      yAxis: {
        title: { text: "Programmatic Budget ($)" },
      },
      series: [
        {
          name: "Budget Required",
          data: analysisData.timelineAnalysis.map((d) => d.budget),
          color: "#dc2626",
          fillOpacity: 0.3,
        },
      ],
      plotOptions: {
        area: {
          marker: { enabled: false },
          lineWidth: 2,
        },
      },
    };

    // 3. Position Volume Impact Chart
    const positionChart = {
      chart: { type: "column", height: 300 },
      title: { text: "Position Volume Impact", style: { fontSize: "16px" } },
      subtitle: { text: "Budget scaling with position volume" },
      xAxis: {
        title: { text: "Number of Positions" },
        categories: analysisData.positionAnalysis.map((d) => d.positions),
      },
      yAxis: {
        title: { text: "Programmatic Budget ($)" },
      },
      series: [
        {
          name: "Budget Required",
          data: analysisData.positionAnalysis.map((d) => d.budget),
          color: "#1e40af",
        },
      ],
      plotOptions: {
        column: {
          dataLabels: { enabled: false },
        },
      },
    };

    return {
      recruiterChart,
      timelineChart,
      positionChart,
    };
  };

  const loadPreset = (presetType) => {
    // Show a brief loading state for better UX
    const originalText = document.querySelector(`[data-preset="${presetType}"]`)?.textContent;
    const presetButton = document.querySelector(`[data-preset="${presetType}"]`);
    if (presetButton) {
      presetButton.textContent = "Loading...";
      presetButton.disabled = true;
    }

    setTimeout(() => {
      const presets = {
        "forklift-operators": {
          jobTitle: "Forklift Operator",
          industry: "Manufacturing",
          location: "Jacksonville, FL",
          seniority: "Entry Level",
          companySize: "Medium (201-1000)",
          numberOfPositions: 15, // Increased to create minor shortage
          timeToFillTarget: 21,
          clientName: "Jacksonville Logistics",
          brandPresence: "Medium",
          applicationComplexity: "Simple",
          recruitersAssigned: 2,
          desiredTimeToHire: 21,
          billRate: 28,
          payRate: 22,
          contractType: "Contract",
          contractDuration: 6,
          totalBudget: 25000,
          urgency: "Normal",
          competitiveLevel: "Medium",
          talentPoolSize: "Medium", // Reduced pool size
        },
        "healthcare-nurses": {
          jobTitle: "Registered Nurse",
          industry: "Healthcare",
          location: "New York, NY",
          seniority: "Mid Level",
          companySize: "Large (1001-5000)",
          numberOfPositions: 20, // Increased for moderate shortage
          timeToFillTarget: 35,
          clientName: "Metro Health System",
          brandPresence: "Medium", // Reduced brand presence
          applicationComplexity: "Complex",
          recruitersAssigned: 3,
          desiredTimeToHire: 30,
          billRate: 52,
          payRate: 40,
          contractType: "Contract",
          contractDuration: 13,
          totalBudget: 80000,
          urgency: "High",
          competitiveLevel: "High",
          talentPoolSize: "Small",
        },
        "tech-developers": {
          jobTitle: "Software Developer",
          industry: "Technology",
          location: "Austin, TX",
          seniority: "Mid Level",
          companySize: "Medium (201-1000)",
          numberOfPositions: 8,
          timeToFillTarget: 42,
          clientName: "Austin Tech Solutions",
          brandPresence: "Medium",
          applicationComplexity: "Medium",
          recruitersAssigned: 2,
          desiredTimeToHire: 35,
          billRate: 85,
          payRate: 65,
          contractType: "Contract",
          contractDuration: 12,
          totalBudget: 60000,
          urgency: "Normal",
          competitiveLevel: "High",
          talentPoolSize: "Medium",
        },
        "retail-managers": {
          jobTitle: "Store Manager",
          industry: "Retail",
          location: "Phoenix, AZ",
          seniority: "Mid Level",
          companySize: "Large (1001-5000)",
          numberOfPositions: 20,
          timeToFillTarget: 28,
          clientName: "Retail Chain Corp",
          brandPresence: "High",
          applicationComplexity: "Medium",
          recruitersAssigned: 3,
          desiredTimeToHire: 25,
          billRate: 35,
          payRate: 28,
          contractType: "Permanent",
          contractDuration: 12,
          totalBudget: 45000,
          urgency: "Normal",
          competitiveLevel: "Medium",
          talentPoolSize: "Large",
        },
        "critical-shortage": {
          jobTitle: "Senior Data Scientist",
          industry: "Technology",
          location: "San Francisco, CA",
          seniority: "Senior Level",
          companySize: "Startup (1-50)",
          numberOfPositions: 5,
          timeToFillTarget: 60,
          clientName: "AI Startup Inc",
          brandPresence: "Low",
          applicationComplexity: "Complex",
          recruitersAssigned: 2,
          desiredTimeToHire: 45,
          billRate: 120,
          payRate: 95,
          contractType: "Contract",
          contractDuration: 12,
          totalBudget: 75000,
          urgency: "Critical",
          competitiveLevel: "High",
          talentPoolSize: "Small",
        },
        "pool-sufficient": {
          jobTitle: "Customer Service Rep",
          industry: "Retail",
          location: "Atlanta, GA",
          seniority: "Entry Level",
          companySize: "Large (1001-5000)",
          numberOfPositions: 5, // Reduced to ensure pool sufficiency
          timeToFillTarget: 14,
          clientName: "Customer Solutions Corp",
          brandPresence: "High",
          applicationComplexity: "Simple",
          recruitersAssigned: 2,
          desiredTimeToHire: 14,
          billRate: 18,
          payRate: 15,
          contractType: "Contract",
          contractDuration: 3,
          totalBudget: 20000,
          urgency: "Low", // Low urgency helps pool availability
          competitiveLevel: "Low",
          talentPoolSize: "Large",
        },
      };

      const preset = presets[presetType];
      if (preset) {
        setInputs((prev) => ({ ...prev, ...preset }));
      }

      // Reset button state
      if (presetButton) {
        presetButton.textContent = originalText;
        presetButton.disabled = false;
      }
    }, 800);
  };

  const resetInputs = () => {
    setInputs({
      jobTitle: "Forklift Operator",
      industry: "Manufacturing",
      location: "Jacksonville, FL",
      seniority: "Entry Level",
      companySize: "Medium (201-1000)",
      numberOfPositions: 10,
      timeToFillTarget: 30,
      clientName: "",
      brandPresence: "Medium",
      applicationComplexity: "Medium",
      hiringProcessComplexity: "Medium",
      // Candidate pool analysis is now data-driven
      // Hiring funnel parameters
      sourcingConversionRate: 0,
      screeningConversionRate: 0,
      interviewConversionRate: 0,
      // Dynamic parameters
      recruitersAssigned: 3,
      desiredTimeToHire: 30,
      // Revenue & Profitability
      billRate: 0,
      payRate: 0,
      contractType: "Contract",
      contractDuration: 12,
      // Historical data
      historicalCPA: 0,
      historicalCPH: 0,
      historicalConversionRate: 0,
      historicalTimeToFill: 0,
      // Budget and goals
      totalBudget: 50000,
      targetCPA: 0,
      targetCPH: 0,
      // Advanced settings
      useProgrammatic: false,
      talentPoolSize: "Medium",
      urgency: "Normal",
      competitiveLevel: "Medium",
    });
    setResults(null);
  };

  // Step navigation
  const goBackToInputs = () => {
    setCurrentStep(1);
  };

  // PDF Export Function
  const exportToPDF = async () => {
    if (!results) return;

    setIsExportingPDF(true);

    try {
      const doc = new jsPDF();

      // Check if autoTable is available
      const hasAutoTable = typeof doc.autoTable === "function";
      console.log("AutoTable available:", hasAutoTable, "Type:", typeof doc.autoTable);
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      let yPosition = 20;

      // Helper function to add new page if needed
      const checkPageBreak = (requiredSpace = 20) => {
        if (yPosition + requiredSpace > pageHeight - 20) {
          doc.addPage();
          yPosition = 20;
        }
      };

      // Helper function to add section header
      const addSectionHeader = (title, color = "#1e40af") => {
        checkPageBreak(15);
        doc.setFontSize(14);
        doc.setTextColor(color);
        doc.setFont(undefined, "bold");
        doc.text(title, 20, yPosition);
        yPosition += 10;
        doc.setDrawColor("#e5e7eb");
        doc.line(20, yPosition, pageWidth - 20, yPosition);
        yPosition += 10;
      };

      // Helper function to add regular text
      const addText = (text, fontSize = 10, color = "#374151", isBold = false) => {
        checkPageBreak();
        doc.setFontSize(fontSize);
        doc.setTextColor(color);
        doc.setFont(undefined, isBold ? "bold" : "normal");

        // Handle long text with wrapping
        const lines = doc.splitTextToSize(text, pageWidth - 40);
        doc.text(lines, 20, yPosition);
        yPosition += lines.length * (fontSize * 0.4) + 5;
      };

      // Title Page
      doc.setFontSize(20);
      doc.setTextColor("#1e40af");
      doc.setFont(undefined, "bold");
      doc.text("Staffing Scenario Analysis Report", pageWidth / 2, 40, { align: "center" });

      doc.setFontSize(12);
      doc.setTextColor("#374151");
      doc.setFont(undefined, "normal");
      doc.text(`${inputs.jobTitle} • ${inputs.industry} • ${inputs.location}`, pageWidth / 2, 55, {
        align: "center",
      });
      doc.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, 70, {
        align: "center",
      });

      yPosition = 90;

      // Executive Summary
      addSectionHeader("📊 Executive Summary");
      addText(
        `Scenario Type: ${inputs.numberOfPositions} ${inputs.jobTitle} positions in ${inputs.location}`,
        11,
        "#374151",
        true
      );
      addText(
        `Confidence Level: ${results.confidenceScore}% | Risk Level: ${results.riskLevel}`,
        11
      );
      addText(
        `Timeline: ${results.actualTimeToFill} days | Recruiters: ${results.recruitersAssigned}`,
        11
      );

      if (results.needsProgrammatic) {
        addText(
          `⚠️ External Budget Required: $${formatNumber(results.programmaticBudget)}`,
          11,
          "#dc2626",
          true
        );
      } else {
        addText(`✅ No External Budget Required - Pool Sufficient`, 11, "#059669", true);
      }
      yPosition += 5;

      // Key Metrics
      addSectionHeader("📈 Key Performance Metrics");

      if (hasAutoTable) {
        // Create metrics table
        const metricsData = [
          ["Metric", "Value", "Status"],
          [
            "Confidence Score",
            `${results.confidenceScore}%`,
            results.confidenceScore >= 75 ? "High" : "Medium",
          ],
          ["Risk Level", results.riskLevel, results.riskLevel === "Low" ? "Good" : "Monitor"],
          [
            "Pool Coverage",
            `${Math.round((results.candidatesFromPool / inputs.numberOfPositions) * 100)}%`,
            "Internal",
          ],
          ["Overall Conversion", `${results.funnelConversion.overall}%`, "End-to-end"],
          ["Recruiter Efficiency", `${results.recruiterEfficiencyFactor}x`, "Multiplier"],
          [
            "Timeline Stress",
            `${results.timelineStress}x`,
            results.timelineStress > 1.2 ? "High" : "Normal",
          ],
          ["Pool Utilization", `${Math.round(results.poolUtilizationRate * 100)}%`, "Capacity"],
        ];

        doc.autoTable({
          head: [metricsData[0]],
          body: metricsData.slice(1),
          startY: yPosition,
          theme: "grid",
          headStyles: { fillColor: [30, 64, 175], textColor: 255, fontSize: 10 },
          bodyStyles: { fontSize: 9 },
          columnStyles: {
            0: { cellWidth: 60 },
            1: { cellWidth: 40, halign: "center" },
            2: { cellWidth: 40, halign: "center" },
          },
        });

        yPosition = doc.lastAutoTable.finalY + 15;
      } else {
        // Fallback to simple text format
        addText(
          `• Confidence Score: ${results.confidenceScore}% (${results.confidenceScore >= 75 ? "High" : "Medium"})`
        );
        addText(
          `• Risk Level: ${results.riskLevel} (${results.riskLevel === "Low" ? "Good" : "Monitor"})`
        );
        addText(
          `• Pool Coverage: ${Math.round((results.candidatesFromPool / inputs.numberOfPositions) * 100)}% (Internal)`
        );
        addText(`• Overall Conversion: ${results.funnelConversion.overall}% (End-to-end)`);
        addText(`• Recruiter Efficiency: ${results.recruiterEfficiencyFactor}x (Multiplier)`);
        addText(
          `• Timeline Stress: ${results.timelineStress}x (${results.timelineStress > 1.2 ? "High" : "Normal"})`
        );
        addText(`• Pool Utilization: ${Math.round(results.poolUtilizationRate * 100)}% (Capacity)`);
        yPosition += 5;
      }

      // Hiring Funnel Analysis
      addSectionHeader("🔄 Hiring Funnel Analysis");

      if (hasAutoTable) {
        const funnelData = [
          ["Stage", "Conversion Rate", "Candidates Needed", "Success Rate"],
          [
            "Sourcing",
            `${results.funnelConversion.sourcing}%`,
            `${results.candidatesNeededSourcing}`,
            "Initial Pool",
          ],
          [
            "Screening",
            `${results.funnelConversion.screening}%`,
            `${results.candidatesNeededScreening}`,
            "Qualified",
          ],
          [
            "Interview",
            `${results.funnelConversion.interview}%`,
            `${results.candidatesNeededInterview}`,
            "Final Stage",
          ],
          [
            "Overall Success",
            `${results.funnelConversion.overall}%`,
            `${inputs.numberOfPositions}`,
            "Hired",
          ],
        ];

        doc.autoTable({
          head: [funnelData[0]],
          body: funnelData.slice(1),
          startY: yPosition,
          theme: "grid",
          headStyles: { fillColor: [30, 64, 175], textColor: 255, fontSize: 10 },
          bodyStyles: { fontSize: 9 },
        });

        yPosition = doc.lastAutoTable.finalY + 15;
      } else {
        // Fallback to simple text format
        addText(
          `• Sourcing: ${results.funnelConversion.sourcing}% conversion (${results.candidatesNeededSourcing} candidates needed)`
        );
        addText(
          `• Screening: ${results.funnelConversion.screening}% conversion (${results.candidatesNeededScreening} candidates needed)`
        );
        addText(
          `• Interview: ${results.funnelConversion.interview}% conversion (${results.candidatesNeededInterview} candidates needed)`
        );
        addText(
          `• Overall Success: ${results.funnelConversion.overall}% conversion (${inputs.numberOfPositions} positions to fill)`
        );
        yPosition += 5;
      }

      // Timeline Breakdown
      addSectionHeader("📅 Timeline Analysis");
      addText(
        `Total Timeline: ${results.actualTimeToFill} days (Target: ${inputs.timeToFillTarget} days)`,
        11,
        "#374151",
        true
      );
      addText(
        `Sourcing Phase: ${results.timelineBreakdown?.sourcing || Math.round(results.actualTimeToFill * 0.4)} days`
      );
      addText(
        `Screening Phase: ${results.timelineBreakdown?.screening || Math.round(results.actualTimeToFill * 0.3)} days`
      );
      addText(
        `Interview Phase: ${results.timelineBreakdown?.interview || Math.round(results.actualTimeToFill * 0.3)} days`
      );
      addText(
        `Timeline Stress Factor: ${results.timelineStress}x ${results.timelineStress > 1.2 ? "(High Pressure)" : "(Normal)"}`,
        10,
        results.timelineStress > 1.2 ? "#dc2626" : "#059669"
      );

      // Budget Analysis
      addSectionHeader("💰 Budget Analysis");
      if (results.needsProgrammatic) {
        addText(
          `External Advertising Budget: $${formatNumber(results.programmaticBudget)}`,
          11,
          "#dc2626",
          true
        );
        addText(`Cost Per Application: $${formatNumber(results.costPerApplication || 0)}`);
        addText(`Cost Per Hire: $${formatNumber(results.costPerHire || 0)}`);
      } else {
        addText("✅ No External Budget Required", 11, "#059669", true);
        addText("Internal talent pool is sufficient for this scenario");
      }

      if (inputs.billRate > 0) {
        addText(`Bill Rate: $${inputs.billRate}/hr | Pay Rate: $${inputs.payRate}/hr`);
        addText(`Margin: $${inputs.billRate - inputs.payRate}/hr per position`);
      }

      // New Page for Detailed Analysis
      doc.addPage();
      yPosition = 20;

      // Resource Optimization
      addSectionHeader("🔧 Resource Optimization Recommendations");
      addText(
        "Based on your scenario analysis, here are prioritized actions:",
        11,
        "#374151",
        true
      );

      if (hasAutoTable) {
        // Resource allocation table
        const resourceData = [
          ["Resource Type", "Allocation", "Status"],
          ["Recruiters Assigned", `${results.recruitersAssigned}`, "Required"],
          ["Pool Candidates", `${results.candidatesFromPool}`, "Available"],
          [
            "External Budget",
            results.needsProgrammatic
              ? `$${formatNumber(results.programmaticBudget)}`
              : "Not Required",
            results.needsProgrammatic ? "Required" : "Sufficient",
          ],
          ["Timeline Buffer", `${Math.round(results.actualTimeToFill * 0.1)} days`, "Recommended"],
        ];

        doc.autoTable({
          head: [resourceData[0]],
          body: resourceData.slice(1),
          startY: yPosition,
          theme: "striped",
          headStyles: { fillColor: [30, 64, 175], textColor: 255, fontSize: 10 },
          bodyStyles: { fontSize: 9 },
          columnStyles: {
            0: { cellWidth: 70 },
            1: { cellWidth: 50, halign: "center" },
            2: { cellWidth: 50, halign: "center" },
          },
        });

        yPosition = doc.lastAutoTable.finalY + 15;
      } else {
        // Fallback to simple text format
        addText(`• Assign ${results.recruitersAssigned} recruiters to this project`);
        addText(`• Activate ${results.candidatesFromPool} candidates from talent pool`);
        if (!results.needsProgrammatic) {
          addText("• ✅ No external advertising required - leverage internal resources");
        } else {
          addText(`• Budget $${formatNumber(results.programmaticBudget)} for external sourcing`);
        }
        addText(`• Add ${Math.round(results.actualTimeToFill * 0.1)} days timeline buffer`);
        yPosition += 5;
      }

      // Process Execution
      addSectionHeader("⚡ Process Execution Timeline");
      addText(`Target completion: ${results.actualTimeToFill} days`, 11, "#374151", true);
      addText(`Sourcing phase: ${Math.round(results.actualTimeToFill * 0.4)} days`);
      addText(`Screening phase: ${Math.round(results.actualTimeToFill * 0.3)} days`);
      addText(`Interview phase: ${Math.round(results.actualTimeToFill * 0.3)} days`);
      addText(`Monitor ${results.funnelConversion.overall}% funnel conversion rate`);

      // Success Monitoring
      addSectionHeader("📊 Success Monitoring KPIs");
      addText(
        `Track candidate pool utilization: ${Math.round(results.poolUtilizationRate * 100)}%`
      );
      addText(`Maintain recruiter efficiency above ${results.recruiterEfficiencyFactor}x`);
      addText(`Monitor risk level: ${results.riskLevel} (${results.confidenceScore}% confidence)`);
      addText("Weekly progress reviews recommended");
      addText("Adjust parameters if conversion rates drop below 4%");

      // Risk Mitigation
      addSectionHeader("🛡️ Risk Mitigation Strategies");
      addText("Build 20% buffer time for unexpected delays");
      addText("Establish weekly checkpoint meetings");
      addText("Document lessons learned for future scenarios");
      if (results.timelineStress > 1.2) {
        addText("⚠️ High timeline stress detected - consider additional resources", 10, "#dc2626");
      }

      // Methodology
      addSectionHeader("🔬 Analysis Methodology");
      addText("Calculation Methodology:", 11, "#374151", true);
      addText("1. Pool Analysis: Historical data analysis of candidate availability");
      addText("2. Funnel Conversion: Industry benchmarks and historical performance");
      addText("3. Resource Modeling: Recruiter efficiency and capacity analysis");
      addText("4. Risk Assessment: Weighted scoring based on multiple factors");

      addText("Data Sources & Benchmarks:", 11, "#374151", true);
      addText("• Industry benchmarks by role and location");
      addText("• Historical conversion rates from ATS data");
      addText("• Market salary and competition analysis");
      addText("• Time-to-fill standards by role complexity");

      // Footer
      doc.setFontSize(8);
      doc.setTextColor("#6b7280");
      doc.text(
        `Generated by Staffing Scenario Planner | ${new Date().toLocaleString()}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: "center" }
      );

      // Save the PDF
      const fileName = `Staffing_Scenario_${inputs.jobTitle.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`;
      doc.save(fileName);
    } catch (error) {
      console.error("Error generating PDF:", error);
      console.error("Error details:", error.message, error.stack);
      alert(`Error generating PDF: ${error.message}. Please try again.`);
    } finally {
      setIsExportingPDF(false);
    }
  };

  // Mode toggle function
  const toggleMode = () => {
    setIsAdvancedMode(!isAdvancedMode);

    // If switching to basic mode, apply smart defaults for hidden fields
    if (isAdvancedMode) {
      setInputs((prev) => ({
        ...prev,
        // Apply smart defaults when switching to basic mode
        companySize: "Medium (201-1000)",
        brandPresence: "Medium",
        applicationComplexity: "Medium",
        hiringProcessComplexity: "Medium",
        contractType: "Contract",
        contractDuration: 12,
        billRate: 0, // Use market rate
        payRate: 0, // Use market rate
        urgency: "Normal",
        competitiveLevel: "Medium",
        talentPoolSize: "Medium",
      }));
    }
  };

  return (
    <Box
      sx={{
        p: 3,
        maxWidth: "1400px",
        margin: "0 auto",
        height: "calc(100vh - 120px)",
        overflowY: "auto",
      }}
    >
      {/* Compact Header */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            bgcolor: "white",
            borderRadius: 2,
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            border: "1px solid #e5e7eb",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: "#1a1a1a", mb: 0 }}>
                Scenario Planner
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.875rem" }}>
                {currentStep === 1 ? "Configure parameters" : "Analysis results"}
              </Typography>
            </Box>

            {/* Compact Step Indicator */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                label="1. Configure"
                size="small"
                sx={{
                  bgcolor: currentStep === 1 ? "#1e40af" : "#f5f5f5",
                  color: currentStep === 1 ? "white" : "#666",
                  fontWeight: 500,
                  fontSize: "0.75rem",
                }}
              />
              <Box sx={{ width: 16, height: 1, bgcolor: "#e0e0e0" }} />
              <Chip
                label="2. Results"
                size="small"
                sx={{
                  bgcolor: currentStep === 2 ? "#1e40af" : "#f5f5f5",
                  color: currentStep === 2 ? "white" : "#666",
                  fontWeight: 500,
                  fontSize: "0.75rem",
                }}
              />
            </Box>
          </Box>

          {/* Compact Mode Toggle - Only show on input step */}
          {currentStep === 1 && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: isAdvancedMode ? "#6B7280" : "#1E3A8A",
                  fontSize: "0.875rem",
                }}
              >
                Basic
              </Typography>
              <Switch
                size="small"
                checked={isAdvancedMode}
                onChange={toggleMode}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#1E3A8A",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#1E3A8A",
                  },
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: isAdvancedMode ? "#1E3A8A" : "#6B7280",
                  fontSize: "0.875rem",
                }}
              >
                Advanced
              </Typography>
            </Box>
          )}
        </Box>

        {currentStep === 1 && (
          <Box sx={{ mt: 2 }}>
            {/* Compact Scenario Type & Presets */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                bgcolor: "white",
                borderRadius: 2,
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                border: "1px solid #e5e7eb",
                mb: 2,
              }}
            >
              {/* Scenario Type Selection - Compact */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 500, color: "#374151", minWidth: "fit-content" }}
                >
                  Scenario Type:
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Chip
                    label="New Client"
                    onClick={() => setScenarioType("new")}
                    variant={scenarioType === "new" ? "filled" : "outlined"}
                    size="small"
                    sx={{
                      bgcolor: scenarioType === "new" ? "#1e40af" : "transparent",
                      color: scenarioType === "new" ? "white" : "#1e40af",
                      borderColor: "#1e40af",
                      "&:hover": { bgcolor: scenarioType === "new" ? "#1565c0" : "#f3f4f6" },
                    }}
                  />
                  <Chip
                    label="Existing Client"
                    onClick={() => setScenarioType("existing")}
                    variant={scenarioType === "existing" ? "filled" : "outlined"}
                    size="small"
                    sx={{
                      bgcolor: scenarioType === "existing" ? "#1e40af" : "transparent",
                      color: scenarioType === "existing" ? "white" : "#1e40af",
                      borderColor: "#1e40af",
                      "&:hover": { bgcolor: scenarioType === "existing" ? "#1565c0" : "#f3f4f6" },
                    }}
                  />
                </Box>
              </Box>

              {/* Quick Presets - Horizontal */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 500, color: "#374151", minWidth: "fit-content" }}
                >
                  Quick Start:
                </Typography>
                <Chip
                  label="✅ Pool Sufficient"
                  onClick={() => loadPreset("pool-sufficient")}
                  data-preset="pool-sufficient"
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "#059669",
                    color: "#059669",
                    "&:hover": { backgroundColor: "#D1FAE5" },
                  }}
                />
                <Chip
                  label="🟡 Minor Shortage"
                  onClick={() => loadPreset("forklift-operators")}
                  data-preset="forklift-operators"
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "#1e40af",
                    color: "#1e40af",
                    "&:hover": { backgroundColor: "#FEF3C7" },
                  }}
                />
                <Chip
                  label="🟠 Moderate Shortage"
                  onClick={() => loadPreset("healthcare-nurses")}
                  data-preset="healthcare-nurses"
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "#f97316",
                    color: "#f97316",
                    "&:hover": { backgroundColor: "#FED7AA" },
                  }}
                />
                <Chip
                  label="🔴 Critical Shortage"
                  onClick={() => loadPreset("critical-shortage")}
                  data-preset="critical-shortage"
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "#dc2626",
                    color: "#dc2626",
                    "&:hover": { backgroundColor: "#FEE2E2" },
                  }}
                />
              </Box>
            </Box>
          </Box>
        )}
      </Box>

      {/* Step 1: Input Configuration */}
      {currentStep === 1 && (
        <Box sx={{ mb: 6 }}>
          {/* Configuration Header - Compact */}
          <Box
            sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "#1e40af",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Tune sx={{ fontSize: 20 }} />
              Configuration
            </Typography>
            <Tooltip title="Reset all inputs">
              <IconButton onClick={resetInputs} size="small" sx={{ color: "#6b7280" }}>
                <Refresh fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Basic Mode Form */}
          {!isAdvancedMode && (
            <Card
              sx={{
                mb: 3,
                borderRadius: 2,
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                border: "1px solid #e3f2fd",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#1565c0" }}>
                  🚀 Quick Configuration
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Job Title"
                      value={inputs.jobTitle}
                      onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                      placeholder="e.g., Customer Service Rep"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1565c0" },
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Industry</InputLabel>
                      <Select
                        value={inputs.industry}
                        onChange={(e) => handleInputChange("industry", e.target.value)}
                        label="Industry"
                        sx={{ borderRadius: 2 }}
                      >
                        {Object.keys(INDUSTRY_BENCHMARKS).map((industry) => (
                          <MenuItem key={industry} value={industry}>
                            {industry}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Location</InputLabel>
                      <Select
                        value={inputs.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        label="Location"
                        sx={{ borderRadius: 2 }}
                      >
                        {Object.keys(LOCATION_MULTIPLIERS).map((location) => (
                          <MenuItem key={location} value={location}>
                            {location}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Number of Positions"
                      type="number"
                      value={inputs.numberOfPositions}
                      onChange={(e) =>
                        handleInputChange("numberOfPositions", parseInt(e.target.value) || 1)
                      }
                      inputProps={{ min: 1, max: 500 }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1565c0" },
                        },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Target Time to Fill (days)"
                      type="number"
                      value={inputs.timeToFillTarget}
                      onChange={(e) =>
                        handleInputChange("timeToFillTarget", parseInt(e.target.value) || 1)
                      }
                      inputProps={{ min: 1, max: 365 }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          "&:hover fieldset": { borderColor: "#1565c0" },
                        },
                      }}
                    />
                  </Grid>
                </Grid>

                <Alert severity="info" sx={{ mt: 2, borderRadius: 2 }}>
                  <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                    <strong>Smart defaults applied:</strong> Entry-level seniority, medium company
                    size, market rates. Switch to Advanced for full customization.
                  </Typography>
                </Alert>
              </CardContent>
            </Card>
          )}

          {/* Advanced Mode Form */}
          {isAdvancedMode && (
            <Card
              sx={{
                borderRadius: 2,
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                border: "1px solid #e5e7eb",
                overflow: "hidden",
              }}
            >
              {/* Job Requirements Accordion */}
              <Accordion
                defaultExpanded
                sx={{
                  boxShadow: "none",
                  "&:before": { display: "none" },
                  "&.Mui-expanded": { margin: 0 },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    bgcolor: "#f8fafc",
                    borderBottom: "1px solid #e5e7eb",
                    minHeight: 56,
                    "&.Mui-expanded": { minHeight: 56 },
                    "& .MuiAccordionSummary-content": { alignItems: "center", margin: "12px 0" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#1e40af" }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                      Job Requirements
                    </Typography>
                    <Tooltip title="Define the basic job specifications and requirements">
                      <HelpOutline sx={{ fontSize: 16, color: "#6b7280", ml: 1 }} />
                    </Tooltip>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Job Title"
                        value={inputs.jobTitle}
                        onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                        size="small"
                        variant="outlined"
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Industry</InputLabel>
                        <Select
                          value={inputs.industry}
                          onChange={(e) => handleInputChange("industry", e.target.value)}
                          label="Industry"
                        >
                          {Object.keys(INDUSTRY_BENCHMARKS).map((industry) => (
                            <MenuItem key={industry} value={industry}>
                              {industry}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Location</InputLabel>
                        <Select
                          value={inputs.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          label="Location"
                        >
                          {Object.keys(LOCATION_MULTIPLIERS).map((location) => (
                            <MenuItem key={location} value={location}>
                              {location}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Seniority Level</InputLabel>
                        <Select
                          value={inputs.seniority}
                          onChange={(e) => handleInputChange("seniority", e.target.value)}
                          label="Seniority Level"
                        >
                          {Object.keys(SENIORITY_MULTIPLIERS).map((level) => (
                            <MenuItem key={level} value={level}>
                              {level}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              {/* Client Profile Accordion */}
              <Accordion
                defaultExpanded
                sx={{
                  boxShadow: "none",
                  "&:before": { display: "none" },
                  "&.Mui-expanded": { margin: 0 },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    bgcolor: "#f8fafc",
                    borderBottom: "1px solid #e5e7eb",
                    minHeight: 56,
                    "&.Mui-expanded": { minHeight: 56 },
                    "& .MuiAccordionSummary-content": { alignItems: "center", margin: "12px 0" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#1e40af" }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                      Client Profile
                    </Typography>
                    <Tooltip title="Information about the client company and hiring process">
                      <HelpOutline sx={{ fontSize: 16, color: "#6b7280", ml: 1 }} />
                    </Tooltip>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Client/Company Name"
                        value={inputs.clientName}
                        onChange={(e) => handleInputChange("clientName", e.target.value)}
                        size="small"
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Company Size</InputLabel>
                        <Select
                          value={inputs.companySize}
                          onChange={(e) => handleInputChange("companySize", e.target.value)}
                          label="Company Size"
                        >
                          {Object.keys(COMPANY_SIZE_MULTIPLIERS).map((size) => (
                            <MenuItem key={size} value={size}>
                              {size}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Brand Presence</InputLabel>
                        <Select
                          value={inputs.brandPresence}
                          onChange={(e) => handleInputChange("brandPresence", e.target.value)}
                          label="Brand Presence"
                        >
                          <MenuItem value="Low">Low</MenuItem>
                          <MenuItem value="Medium">Medium</MenuItem>
                          <MenuItem value="High">High</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Application Process</InputLabel>
                        <Select
                          value={inputs.applicationComplexity}
                          onChange={(e) =>
                            handleInputChange("applicationComplexity", e.target.value)
                          }
                          label="Application Process"
                        >
                          <MenuItem value="Simple">Simple</MenuItem>
                          <MenuItem value="Medium">Medium</MenuItem>
                          <MenuItem value="Complex">Complex</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              {/* Revenue & Profitability Accordion */}
              <Accordion
                defaultExpanded
                sx={{
                  boxShadow: "none",
                  "&:before": { display: "none" },
                  "&.Mui-expanded": { margin: 0 },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    bgcolor: "#f8fafc",
                    borderBottom: "1px solid #e5e7eb",
                    minHeight: 56,
                    "&.Mui-expanded": { minHeight: 56 },
                    "& .MuiAccordionSummary-content": { alignItems: "center", margin: "12px 0" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#1e40af" }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                      Revenue & Profitability
                    </Typography>
                    <Tooltip title="Financial parameters including rates, contract terms, and budget">
                      <HelpOutline sx={{ fontSize: 16, color: "#6b7280", ml: 1 }} />
                    </Tooltip>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Contract Type</InputLabel>
                        <Select
                          value={inputs.contractType}
                          onChange={(e) => handleInputChange("contractType", e.target.value)}
                          label="Contract Type"
                        >
                          <MenuItem value="Contract">Contract</MenuItem>
                          <MenuItem value="Permanent">Permanent</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    {inputs.contractType === "Contract" && (
                      <Grid item xs={4}>
                        <TextField
                          fullWidth
                          label="Contract Duration (months)"
                          type="number"
                          value={inputs.contractDuration}
                          onChange={(e) =>
                            handleInputChange("contractDuration", parseInt(e.target.value) || 12)
                          }
                          size="small"
                          inputProps={{ min: 1, max: 60 }}
                        />
                      </Grid>
                    )}
                    <Grid item xs={4}>
                      <TextField
                        fullWidth
                        label="Bill Rate ($/hr) - 0 for market rate"
                        type="number"
                        value={inputs.billRate}
                        onChange={(e) =>
                          handleInputChange("billRate", parseFloat(e.target.value) || 0)
                        }
                        size="small"
                        inputProps={{ min: 0, step: 0.5 }}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <TextField
                        fullWidth
                        label="Pay Rate ($/hr) - 0 for market rate"
                        type="number"
                        value={inputs.payRate}
                        onChange={(e) =>
                          handleInputChange("payRate", parseFloat(e.target.value) || 0)
                        }
                        size="small"
                        inputProps={{ min: 0, step: 0.5 }}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Competitive Level</InputLabel>
                        <Select
                          value={inputs.competitiveLevel}
                          onChange={(e) => handleInputChange("competitiveLevel", e.target.value)}
                          label="Competitive Level"
                        >
                          <MenuItem value="Low">Low Competition</MenuItem>
                          <MenuItem value="Medium">Medium Competition</MenuItem>
                          <MenuItem value="High">High Competition</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              {/* Historical Data Accordion (for existing clients) */}
              {scenarioType === "existing" && (
                <Accordion
                  sx={{
                    mb: 2,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    borderRadius: "8px !important",
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore />}
                    sx={{
                      bgcolor: "#f8fafc",
                      borderRadius: "8px 8px 0 0",
                      "& .MuiAccordionSummary-content": { alignItems: "center" },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#1e40af" }} />
                      <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                        Historical Performance
                      </Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 3 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="Historical CPA ($)"
                          type="number"
                          value={inputs.historicalCPA}
                          onChange={(e) =>
                            handleInputChange("historicalCPA", parseFloat(e.target.value) || 0)
                          }
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="Historical CPH ($)"
                          type="number"
                          value={inputs.historicalCPH}
                          onChange={(e) =>
                            handleInputChange("historicalCPH", parseFloat(e.target.value) || 0)
                          }
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="Conversion Rate (%)"
                          type="number"
                          value={inputs.historicalConversionRate * 100}
                          onChange={(e) =>
                            handleInputChange(
                              "historicalConversionRate",
                              (parseFloat(e.target.value) || 0) / 100
                            )
                          }
                          size="small"
                          inputProps={{ min: 0, max: 100, step: 0.1 }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="Avg Time to Fill (days)"
                          type="number"
                          value={inputs.historicalTimeToFill}
                          onChange={(e) =>
                            handleInputChange("historicalTimeToFill", parseInt(e.target.value) || 0)
                          }
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              )}

              {/* Planning Parameters Accordion */}
              <Accordion
                defaultExpanded
                sx={{
                  boxShadow: "none",
                  "&:before": { display: "none" },
                  "&.Mui-expanded": { margin: 0 },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    bgcolor: "#f8fafc",
                    minHeight: 56,
                    "&.Mui-expanded": { minHeight: 56 },
                    "& .MuiAccordionSummary-content": { alignItems: "center", margin: "12px 0" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#1e40af" }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                      Planning Parameters
                    </Typography>
                    <Tooltip title="Key planning variables like positions, timeline, and budget constraints">
                      <HelpOutline sx={{ fontSize: 16, color: "#6b7280", ml: 1 }} />
                    </Tooltip>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3, bgcolor: "#fafbfc" }}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "0.875rem", mb: 3 }}
                  >
                    Adjust the key parameters to see real-time impact on your scenario
                  </Typography>

                  {/* 2x3 Grid for all sliders */}
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6} lg={4}>
                      <Card
                        sx={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          "&:hover": {
                            borderColor: "#1e40af",
                            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "1rem", mb: 1 }}
                          >
                            Number of Positions
                          </Typography>
                          <Typography variant="h5" sx={{ color: "#1e40af", mb: 2 }}>
                            {inputs.numberOfPositions}
                          </Typography>
                          <Slider
                            value={inputs.numberOfPositions}
                            onChange={(e, newValue) =>
                              handleInputChange("numberOfPositions", newValue)
                            }
                            min={1}
                            max={100}
                            step={1}
                            sx={{ color: "#1e40af" }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.875rem", mt: 1 }}
                          >
                            Total positions to be filled
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6} lg={4}>
                      <Card
                        sx={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          "&:hover": {
                            borderColor: "#1e40af",
                            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "1rem", mb: 1 }}
                          >
                            Total Budget
                          </Typography>
                          <Typography variant="h5" sx={{ color: "#1e40af", mb: 2 }}>
                            {formatCurrency(inputs.totalBudget, "USD", "en-US")}
                          </Typography>
                          <Slider
                            value={inputs.totalBudget}
                            onChange={(e, newValue) => handleInputChange("totalBudget", newValue)}
                            min={5000}
                            max={500000}
                            step={1000}
                            sx={{ color: "#1e40af" }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.875rem", mt: 1 }}
                          >
                            Total budget allocated
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6} lg={4}>
                      <Card
                        sx={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          "&:hover": {
                            borderColor: "#1e40af",
                            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "1rem", mb: 1 }}
                          >
                            Target Time to Fill
                          </Typography>
                          <Typography variant="h5" sx={{ color: "#1e40af", mb: 2 }}>
                            {inputs.timeToFillTarget} days
                          </Typography>
                          <Slider
                            value={inputs.timeToFillTarget}
                            onChange={(e, newValue) =>
                              handleInputChange("timeToFillTarget", newValue)
                            }
                            min={7}
                            max={90}
                            step={1}
                            sx={{ color: "#1e40af" }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.875rem", mt: 1 }}
                          >
                            Desired timeline to complete
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6} lg={4}>
                      <Card
                        sx={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          "&:hover": {
                            borderColor: "#1e40af",
                            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "1rem", mb: 1 }}
                          >
                            Target CPA
                          </Typography>
                          <Typography variant="h5" sx={{ color: "#1e40af", mb: 2 }}>
                            {inputs.targetCPA === 0
                              ? "Market Rate"
                              : formatCurrency(inputs.targetCPA, "USD", "en-US")}
                          </Typography>
                          <Slider
                            value={inputs.targetCPA}
                            onChange={(e, newValue) => handleInputChange("targetCPA", newValue)}
                            min={0}
                            max={500}
                            step={5}
                            sx={{ color: "#1e40af" }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.875rem", mt: 1 }}
                          >
                            Cost per application target
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6} lg={4}>
                      <Card
                        sx={{
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          "&:hover": {
                            borderColor: "#1e40af",
                            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                          },
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "1rem", mb: 1 }}
                          >
                            Target CPH
                          </Typography>
                          <Typography variant="h5" sx={{ color: "#1e40af", mb: 2 }}>
                            {inputs.targetCPH === 0
                              ? "Market Rate"
                              : formatCurrency(inputs.targetCPH, "USD", "en-US")}
                          </Typography>
                          <Slider
                            value={inputs.targetCPH}
                            onChange={(e, newValue) => handleInputChange("targetCPH", newValue)}
                            min={0}
                            max={5000}
                            step={50}
                            sx={{ color: "#1e40af" }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.875rem", mt: 1 }}
                          >
                            Cost per hire target
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    {scenarioType === "existing" && (
                      <Grid item xs={12} md={6} lg={4}>
                        <Card
                          sx={{
                            border: "1px solid #e5e7eb",
                            borderRadius: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                            "&:hover": {
                              borderColor: "#1e40af",
                              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                            },
                          }}
                        >
                          <CardContent sx={{ p: 3 }}>
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, fontSize: "1rem", mb: 1 }}
                            >
                              Conversion Rate
                            </Typography>
                            <Typography variant="h5" sx={{ color: "#1e40af", mb: 2 }}>
                              {Math.round(inputs.historicalConversionRate * 100)}%
                            </Typography>
                            <Slider
                              value={inputs.historicalConversionRate * 100}
                              onChange={(e, newValue) =>
                                handleInputChange("historicalConversionRate", newValue / 100)
                              }
                              min={1}
                              max={50}
                              step={0.5}
                              sx={{ color: "#1e40af" }}
                            />
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ fontSize: "0.875rem", mt: 1 }}
                            >
                              Historical conversion rate
                            </Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    )}
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Card>
          )}

          {/* Generate Button - Prominent (for both modes) */}
          <Box
            sx={{
              mt: 4,
              pt: 3,
              pb: 4,
              borderTop: "1px solid #e5e7eb",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={calculateScenario}
              disabled={isCalculating}
              startIcon={isCalculating ? <Schedule /> : <PlayArrow />}
              sx={{
                py: 1.5,
                px: 6,
                fontSize: "1.1rem",
                fontWeight: 600,
                borderRadius: 2,
                background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
                boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)",
                  boxShadow: "0 6px 16px rgba(59, 130, 246, 0.4)",
                },
              }}
            >
              {isCalculating ? "Calculating Scenario..." : "Generate Scenario Plan"}
            </Button>
          </Box>
        </Box>
      )}

      {/* Step 2: Results Page */}
      {currentStep === 2 && results && (
        <Box sx={{ mb: 6 }}>
          {/* Modern Header */}
          <Box
            sx={{
              backgroundColor: "white",
              padding: 2,
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
              borderRadius: 2,
              border: "1px solid #e5e7eb",
            }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#1F2937", mb: 0.5 }}>
                {inputs.jobTitle} • {inputs.industry} • {inputs.location} •{" "}
                {inputs.numberOfPositions} positions
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Chip
                  label={`${results.confidenceScore}% Confidence`}
                  sx={{
                    backgroundColor:
                      results.confidenceScore >= 75
                        ? "#D1FAE5"
                        : results.confidenceScore >= 50
                          ? "#FEF3C7"
                          : "#FEE2E2",
                    color:
                      results.confidenceScore >= 75
                        ? "#065F46"
                        : results.confidenceScore >= 50
                          ? "#92400E"
                          : "#B91C1C",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                  }}
                  size="small"
                />
                <Chip
                  label={`${results.riskLevel} Risk`}
                  sx={{
                    backgroundColor:
                      results.riskLevel === "Low"
                        ? "#D1FAE5"
                        : results.riskLevel === "Medium"
                          ? "#FEF3C7"
                          : "#FEE2E2",
                    color:
                      results.riskLevel === "Low"
                        ? "#065F46"
                        : results.riskLevel === "Medium"
                          ? "#92400E"
                          : "#B91C1C",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                  }}
                  size="small"
                />
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                onClick={goBackToInputs}
                sx={{
                  backgroundColor: "#1E3A8A",
                  "&:hover": { backgroundColor: "#1E40AF" },
                  fontWeight: 500,
                }}
              >
                Edit Scenario
              </Button>
              <Button
                variant="outlined"
                startIcon={isExportingPDF ? <Schedule /> : <Download />}
                onClick={exportToPDF}
                disabled={isExportingPDF}
                sx={{
                  borderColor: "#E5E7EB",
                  color: "#374151",
                  "&:hover": { borderColor: "#D1D5DB", backgroundColor: "#F9FAFB" },
                  "&:disabled": { borderColor: "#E5E7EB", color: "#9CA3AF" },
                }}
              >
                {isExportingPDF ? "Generating PDF..." : "Export PDF"}
              </Button>
            </Box>
          </Box>

          {/* Connected Results Card */}
          <Card
            sx={{
              mb: 3,
              borderRadius: 2,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              border: "1px solid #e5e7eb",
              overflow: "hidden",
            }}
          >
            {/* Hero Summary Section */}
            <Box
              sx={{
                bgcolor: "#f8fafc",
                borderBottom: "1px solid #e5e7eb",
                p: 3,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af", mb: 2 }}>
                📊 Scenario Results Overview
              </Typography>
              {/* Key Metrics Grid */}
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box
                    sx={{
                      padding: 2,
                      border: "1px solid #E5E7EB",
                      borderRadius: 1.5,
                      textAlign: "center",
                      backgroundColor: "white",
                    }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 700, color: "#1e40af", mb: 0.5 }}>
                      {results.recruitersAssigned}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: "#374151", mb: 0.5 }}>
                      Recruiters Assigned
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {results.recruiterEfficiencyFactor}x Efficiency
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box
                    sx={{
                      padding: 2,
                      border: "1px solid #E5E7EB",
                      borderRadius: 1.5,
                      textAlign: "center",
                      backgroundColor: "white",
                    }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 700, color: "#7c2d12", mb: 0.5 }}>
                      {results.actualTimeToFill}d
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: "#374151", mb: 0.5 }}>
                      Total Timeline
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {results.timelineStress}x Stress Factor
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box
                    sx={{
                      padding: 2,
                      border: "1px solid #E5E7EB",
                      borderRadius: 1.5,
                      textAlign: "center",
                      backgroundColor: "white",
                    }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 700, color: "#10B981", mb: 0.5 }}>
                      {results.candidatesFromPool}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: "#6B7280", mb: 0.5 }}>
                      Pool Candidates
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Available to Hire
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box
                    sx={{
                      padding: 2,
                      border: "1px solid #E5E7EB",
                      borderRadius: 1.5,
                      textAlign: "center",
                      backgroundColor: "white",
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        color: results.shortage > 0 ? "#dc2626" : "#059669",
                        mb: 0.5,
                      }}
                    >
                      {results.shortage > 0 ? results.shortage : "0"}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: "#374151", mb: 0.5 }}>
                      Candidate Shortage
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Need External Sourcing
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              {/* Risk Banner */}
              <Box
                sx={{
                  backgroundColor:
                    results.riskLevel === "Low"
                      ? "#D1FAE5"
                      : results.riskLevel === "Medium"
                        ? "#FEF3C7"
                        : "#FEE2E2",
                  color:
                    results.riskLevel === "Low"
                      ? "#065F46"
                      : results.riskLevel === "Medium"
                        ? "#92400E"
                        : "#B91C1C",
                  padding: 2,
                  borderRadius: 1.5,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {results.riskLevel === "Low"
                      ? "✅ Feasible Scenario"
                      : results.riskLevel === "Medium"
                        ? "⚠️ Challenging Scenario"
                        : "❌ High Risk Scenario"}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {results.riskLevel === "Low" &&
                      "Good conditions for success. Resource allocation and timeline are realistic."}
                    {results.riskLevel === "Medium" &&
                      "Requires careful monitoring. Consider adjusting resources or timeline."}
                    {results.riskLevel === "High" &&
                      "Significant challenges. Recommend increasing resources or extending timeline."}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {results.confidenceScore}% Confidence - {results.riskLevel} Risk
                  </Typography>
                </Box>
                <Box sx={{ textAlign: "right" }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    External Budget
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {results.needsProgrammatic
                      ? formatCurrency(results.programmaticBudget, "USD", "en-US")
                      : "$0"}
                  </Typography>
                  <Typography variant="body2">
                    {results.needsProgrammatic
                      ? `Required for ${results.shortage} external candidates`
                      : "No external advertising needed"}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* SCENARIO CONTROLS - Connected */}
            <Box sx={{ borderBottom: "1px solid #e5e7eb" }}>
              <Box
                onClick={() => setShowControls(!showControls)}
                sx={{
                  p: 3,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  bgcolor: "#f8fafc",
                  "&:hover": { backgroundColor: "rgba(124, 58, 237, 0.05)" },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                  🎛️ Adjust Scenario Parameters
                </Typography>
                <Box
                  sx={{
                    transform: showControls ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                >
                  <ExpandMore sx={{ color: "#1e40af" }} />
                </Box>
              </Box>
              <Collapse in={showControls}>
                <Box sx={{ p: 3, bgcolor: "white" }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <Box
                        sx={{
                          p: 2,
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          bgcolor: "white",
                        }}
                      >
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                          Positions: {inputs.numberOfPositions}
                        </Typography>
                        <Slider
                          value={inputs.numberOfPositions}
                          onChange={(e, newValue) =>
                            handleInputChange("numberOfPositions", newValue)
                          }
                          min={1}
                          max={200}
                          step={1}
                          sx={{ color: "#1e40af" }}
                          marks={[
                            { value: 1, label: "1" },
                            { value: 50, label: "50" },
                            { value: 100, label: "100" },
                            { value: 200, label: "200" },
                          ]}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Total positions to fill
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Box
                        sx={{
                          p: 2,
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          bgcolor: "white",
                        }}
                      >
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                          Recruiters Assigned: {inputs.recruitersAssigned}
                        </Typography>
                        <Slider
                          value={inputs.recruitersAssigned}
                          onChange={(e, newValue) =>
                            handleInputChange("recruitersAssigned", newValue)
                          }
                          min={1}
                          max={10}
                          step={1}
                          sx={{ color: "#1e40af" }}
                          marks={[
                            {
                              value: results.baseRecruitersNeeded,
                              label: `Rec: ${results.baseRecruitersNeeded}`,
                            },
                          ]}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Efficiency: {results.recruiterEfficiencyFactor}x • Recommended:{" "}
                          {results.baseRecruitersNeeded}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Box
                        sx={{
                          p: 2,
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          bgcolor: "white",
                        }}
                      >
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                          Timeline: {inputs.desiredTimeToHire} days
                        </Typography>
                        <Slider
                          value={inputs.desiredTimeToHire}
                          onChange={(e, newValue) =>
                            handleInputChange("desiredTimeToHire", newValue)
                          }
                          min={7}
                          max={90}
                          step={1}
                          sx={{ color: "#1e40af" }}
                          marks={[
                            {
                              value: results.baseTimeToFill,
                              label: `Base: ${results.baseTimeToFill}d`,
                            },
                          ]}
                        />
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Stress: {results.timelineStress}x • Realistic: {results.baseTimeToFill}d
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Collapse>
            </Box>

            {/* Main Content Grid - Connected */}
            <Box sx={{ borderBottom: "1px solid #e5e7eb" }}>
              <Box
                onClick={() => setShowMainGrid(!showMainGrid)}
                sx={{
                  p: 3,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  bgcolor: "#f8fafc",
                  "&:hover": { backgroundColor: "#F3F4F6" },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                  📊 Analysis Overview
                </Typography>
                <Box
                  sx={{
                    transform: showMainGrid ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                >
                  <ExpandMore sx={{ color: "#1e40af" }} />
                </Box>
              </Box>
              <Collapse in={showMainGrid}>
                <Box sx={{ p: 3, bgcolor: "white" }}>
                  {/* Connected Analysis Cards */}
                  <Grid container spacing={2}>
                    {/* Timeline Breakdown */}
                    <Grid item xs={12} md={4}>
                      <Box
                        sx={{
                          height: "100%",
                          p: 3,
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          bgcolor: "#f9fafb",
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: "#1e40af" }}>
                          📅 Timeline Breakdown
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              p: 1.5,
                              backgroundColor: "#F3F4F6",
                              borderRadius: 1,
                            }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              Sourcing
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e40af" }}>
                              {results.sourcingTime}d
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              p: 1.5,
                              backgroundColor: "#F3F4F6",
                              borderRadius: 1,
                            }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              Screening
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e40af" }}>
                              {results.screeningTime}d
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              p: 1.5,
                              backgroundColor: "#F3F4F6",
                              borderRadius: 1,
                            }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              Interviews
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e40af" }}>
                              {results.interviewTime}d
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              p: 1.5,
                              backgroundColor: "#E8F2FF",
                              borderRadius: 1,
                              border: "1px solid #1e40af",
                            }}
                          >
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              Total
                            </Typography>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: "#1e40af" }}>
                              {results.actualTimeToFill}d
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Hiring Funnel Analysis */}
                    <Grid item xs={12} md={4}>
                      <Box
                        sx={{
                          height: "100%",
                          p: 3,
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          bgcolor: "#f9fafb",
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: "#1e40af" }}>
                          🔄 Hiring Funnel Analysis
                        </Typography>
                        <Box sx={{ mb: 2, p: 1.5, backgroundColor: "#f8fafc", borderRadius: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            Overall Success Rate: {results.funnelConversion.overall}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            From initial sourcing to final hire
                          </Typography>
                        </Box>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                          <Box>
                            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                Sourcing
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 600, color: "#1e40af" }}
                              >
                                {results.funnelConversion.sourcing}%
                              </Typography>
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              {results.candidatesNeededSourcing} candidates →{" "}
                              {Math.round(
                                (results.candidatesNeededSourcing *
                                  results.funnelConversion.sourcing) /
                                  100
                              )}{" "}
                              to screening
                            </Typography>
                          </Box>
                          <Box>
                            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                Screening
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 600, color: "#1e40af" }}
                              >
                                {results.funnelConversion.screening}%
                              </Typography>
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              {results.candidatesNeededScreening} screened →{" "}
                              {Math.round(
                                (results.candidatesNeededScreening *
                                  results.funnelConversion.screening) /
                                  100
                              )}{" "}
                              to interviews
                            </Typography>
                          </Box>
                          <Box>
                            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                Interviews
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 600, color: "#1e40af" }}
                              >
                                {results.funnelConversion.interview}%
                              </Typography>
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              {results.candidatesNeededInterview} interviews →{" "}
                              {inputs.numberOfPositions} final hires
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Budget Analysis */}
                    <Grid item xs={12} md={4}>
                      <Box
                        sx={{
                          height: "100%",
                          p: 3,
                          border: "1px solid #e5e7eb",
                          borderRadius: 2,
                          bgcolor: "#f9fafb",
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: "#1e40af" }}>
                          💰 Budget Analysis
                        </Typography>
                        <Box
                          sx={{
                            mb: 2,
                            p: 1.5,
                            backgroundColor: results.needsProgrammatic ? "#FEF2F2" : "#f8fafc",
                            borderRadius: 1,
                          }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            External Budget:{" "}
                            {results.needsProgrammatic
                              ? formatCurrency(results.programmaticBudget, "USD", "en-US")
                              : "$0"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {results.needsProgrammatic
                              ? "Programmatic advertising required"
                              : "No external spending needed"}
                          </Typography>
                        </Box>
                        {results.needsProgrammatic && (
                          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                            <Box>
                              <Box
                                sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Cost Per Application
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 600, color: "#dc2626" }}
                                >
                                  {formatCurrency(results.estimatedCPA, "USD", "en-US")}
                                </Typography>
                              </Box>
                              <Typography variant="caption" color="text.secondary">
                                Industry standard for {inputs.industry}
                              </Typography>
                            </Box>
                            <Box>
                              <Box
                                sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Applications Needed
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 600, color: "#dc2626" }}
                                >
                                  {formatNumber(results.applicationsNeeded)}
                                </Typography>
                              </Box>
                              <Typography variant="caption" color="text.secondary">
                                To source {results.shortage} external candidates
                              </Typography>
                            </Box>
                            <Box>
                              <Box
                                sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Bill Rate
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 600, color: "#059669" }}
                                >
                                  {formatCurrency(results.billRate, "USD", "en-US")}/hr
                                </Typography>
                              </Box>
                              <Typography variant="caption" color="text.secondary">
                                Market rate for {inputs.jobTitle}
                              </Typography>
                            </Box>
                          </Box>
                        )}
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Collapse>
            </Box>

            {/* Tabbed Insights Section - Connected */}
            <Box sx={{ borderBottom: "1px solid #e5e7eb" }}>
              <Box
                onClick={() => setShowTabs(!showTabs)}
                sx={{
                  p: 3,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  bgcolor: "#f8fafc",
                  "&:hover": { backgroundColor: "#F3F4F6" },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af" }}>
                  🎯 Detailed Insights & Actions
                </Typography>
                <Box
                  sx={{
                    transform: showTabs ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                >
                  <ExpandMore sx={{ color: "#1e40af" }} />
                </Box>
              </Box>
              <Collapse in={showTabs}>
                <Box sx={{ borderBottom: "1px solid #E5E7EB" }}>
                  <Box sx={{ display: "flex", overflow: "auto" }}>
                    <Button
                      onClick={() => setActiveTab(0)}
                      sx={{
                        padding: "12px 24px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 500,
                        color: activeTab === 0 ? "#1E3A8A" : "#6B7280",
                        borderBottom: activeTab === 0 ? "2px solid #1E3A8A" : "none",
                        borderRadius: 0,
                        minWidth: "auto",
                        "&:hover": { backgroundColor: "#F9FAFB" },
                      }}
                    >
                      Optimization Insights
                    </Button>
                    <Button
                      onClick={() => setActiveTab(1)}
                      sx={{
                        padding: "12px 24px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 500,
                        color: activeTab === 1 ? "#1E3A8A" : "#6B7280",
                        borderBottom: activeTab === 1 ? "2px solid #1E3A8A" : "none",
                        borderRadius: 0,
                        minWidth: "auto",
                        "&:hover": { backgroundColor: "#F9FAFB" },
                      }}
                    >
                      Immediate Actions
                    </Button>
                    <Button
                      onClick={() => setActiveTab(2)}
                      sx={{
                        padding: "12px 24px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 500,
                        color: activeTab === 2 ? "#1E3A8A" : "#6B7280",
                        borderBottom: activeTab === 2 ? "2px solid #1E3A8A" : "none",
                        borderRadius: 0,
                        minWidth: "auto",
                        "&:hover": { backgroundColor: "#F9FAFB" },
                      }}
                    >
                      Success Metrics
                    </Button>
                  </Box>
                </Box>
                <Box sx={{ p: 3, bgcolor: "white" }}>
                  {/* Tab 1: Optimization Insights */}
                  {activeTab === 0 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: "#374151", mb: 2 }}>
                        📊 Scenario Analysis & Optimization Insights
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Interactive analysis showing parameter relationships and optimization
                        opportunities
                      </Typography>

                      {(() => {
                        const analysisData = generateScenarioAnalysis();
                        const chartConfigs = generateChartConfigs(analysisData);

                        return (
                          <Grid container spacing={3}>
                            {/* Recruiter Diminishing Returns Analysis */}
                            <Grid item xs={12} lg={4}>
                              <Card
                                sx={{
                                  border: "1px solid #e5e7eb",
                                  borderRadius: 2,
                                  height: "100%",
                                }}
                              >
                                <CardContent sx={{ p: 2 }}>
                                  <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 600, mb: 1, fontSize: "0.9rem" }}
                                  >
                                    🎯 Recruiter Impact & Diminishing Returns
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: "block", mb: 2, fontSize: "0.75rem" }}
                                  >
                                    Shows optimal recruiter count and point of diminishing returns
                                  </Typography>
                                  {chartConfigs.recruiterChart && (
                                    <Chart options={chartConfigs.recruiterChart} />
                                  )}
                                  <Box sx={{ mt: 2, p: 1.5, bgcolor: "#f8faff", borderRadius: 1 }}>
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        fontWeight: 600,
                                        color: "#1e40af",
                                        fontSize: "0.75rem",
                                      }}
                                    >
                                      💡 Key Insight:
                                    </Typography>
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      sx={{ display: "block", fontSize: "0.7rem" }}
                                    >
                                      {analysisData &&
                                        (() => {
                                          const optimalRecruiters =
                                            analysisData.recruiterAnalysis.find(
                                              (r) => r.efficiency >= 0.9 && r.efficiency <= 1.1
                                            );
                                          const currentEfficiency =
                                            results.recruiterEfficiencyFactor;
                                          return currentEfficiency < 0.9
                                            ? `Adding ${Math.ceil((optimalRecruiters?.recruiters || 6) - inputs.recruitersAssigned)} more recruiters could reduce budget by $${Math.round(results.programmaticBudget - (optimalRecruiters?.budget || 0)).toLocaleString()}`
                                            : currentEfficiency > 1.3
                                              ? "You're over-staffed - minimal additional benefit from more recruiters"
                                              : "Current recruiter allocation is near optimal";
                                        })()}
                                    </Typography>
                                  </Box>
                                </CardContent>
                              </Card>
                            </Grid>

                            {/* Timeline Impact Analysis */}
                            <Grid item xs={12} lg={4}>
                              <Card
                                sx={{
                                  border: "1px solid #e5e7eb",
                                  borderRadius: 2,
                                  height: "100%",
                                }}
                              >
                                <CardContent sx={{ p: 2 }}>
                                  <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 600, mb: 1, fontSize: "0.9rem" }}
                                  >
                                    ⏱️ Timeline vs Budget Trade-off
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: "block", mb: 2, fontSize: "0.75rem" }}
                                  >
                                    How timeline changes affect programmatic advertising needs
                                  </Typography>
                                  {chartConfigs.timelineChart && (
                                    <Chart options={chartConfigs.timelineChart} />
                                  )}
                                  <Box sx={{ mt: 2, p: 1.5, bgcolor: "#fef7f0", borderRadius: 1 }}>
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        fontWeight: 600,
                                        color: "#ea580c",
                                        fontSize: "0.75rem",
                                      }}
                                    >
                                      💡 Key Insight:
                                    </Typography>
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      sx={{ display: "block", fontSize: "0.7rem" }}
                                    >
                                      {analysisData &&
                                        (() => {
                                          const currentBudget = results.programmaticBudget;
                                          const relaxedTimeline =
                                            analysisData.timelineAnalysis.find(
                                              (t) => t.days === inputs.desiredTimeToHire + 14
                                            );
                                          const aggressiveTimeline =
                                            analysisData.timelineAnalysis.find(
                                              (t) =>
                                                t.days ===
                                                Math.max(7, inputs.desiredTimeToHire - 14)
                                            );

                                          if (
                                            relaxedTimeline &&
                                            relaxedTimeline.budget < currentBudget
                                          ) {
                                            return `Extending timeline by 14 days could save $${Math.round(currentBudget - relaxedTimeline.budget).toLocaleString()}`;
                                          } else if (
                                            aggressiveTimeline &&
                                            aggressiveTimeline.budget > currentBudget
                                          ) {
                                            return `Shortening timeline by 14 days would increase budget by $${Math.round(aggressiveTimeline.budget - currentBudget).toLocaleString()}`;
                                          } else {
                                            return "Current timeline is balanced for your budget requirements";
                                          }
                                        })()}
                                    </Typography>
                                  </Box>
                                </CardContent>
                              </Card>
                            </Grid>

                            {/* Position Volume Scaling */}
                            <Grid item xs={12} lg={4}>
                              <Card
                                sx={{
                                  border: "1px solid #e5e7eb",
                                  borderRadius: 2,
                                  height: "100%",
                                }}
                              >
                                <CardContent sx={{ p: 2 }}>
                                  <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 600, mb: 1, fontSize: "0.9rem" }}
                                  >
                                    📈 Volume Scaling Analysis
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: "block", mb: 2, fontSize: "0.75rem" }}
                                  >
                                    Budget scaling patterns with position volume changes
                                  </Typography>
                                  {chartConfigs.positionChart && (
                                    <Chart options={chartConfigs.positionChart} />
                                  )}
                                  <Box sx={{ mt: 2, p: 1.5, bgcolor: "#fffbeb", borderRadius: 1 }}>
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        fontWeight: 600,
                                        color: "#1e40af",
                                        fontSize: "0.75rem",
                                      }}
                                    >
                                      💡 Key Insight:
                                    </Typography>
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      sx={{ display: "block", fontSize: "0.7rem" }}
                                    >
                                      {analysisData &&
                                        (() => {
                                          const currentPositions = inputs.numberOfPositions;
                                          const currentBudgetPerPosition =
                                            results.programmaticBudget / currentPositions;
                                          const doubleVolume = analysisData.positionAnalysis.find(
                                            (p) => p.positions >= currentPositions * 2
                                          );

                                          if (doubleVolume) {
                                            const scaledBudgetPerPosition =
                                              doubleVolume.budget / doubleVolume.positions;
                                            const efficiency =
                                              currentBudgetPerPosition > scaledBudgetPerPosition
                                                ? "improves"
                                                : "decreases";
                                            return `Doubling volume ${efficiency} cost efficiency: $${Math.round(scaledBudgetPerPosition)} vs $${Math.round(currentBudgetPerPosition)} per position`;
                                          } else {
                                            return `Current cost per position: $${Math.round(currentBudgetPerPosition)}`;
                                          }
                                        })()}
                                    </Typography>
                                  </Box>
                                </CardContent>
                              </Card>
                            </Grid>
                          </Grid>
                        );
                      })()}
                    </Box>
                  )}

                  {/* Tab 2: Immediate Actions */}
                  {activeTab === 1 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: "#374151", mb: 2 }}>
                        🎯 Immediate Actions & Recommendations
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Based on your scenario analysis, here are prioritized actions to optimize
                        your hiring success.
                      </Typography>

                      <Grid container spacing={3}>
                        {/* Resource Optimization */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 2, backgroundColor: "#f8fafc", borderRadius: 1, mb: 2 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 1, color: "#1e40af" }}
                            >
                              🔧 Resource Optimization
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Assign {results.recruitersAssigned} recruiters to this project
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Activate {results.candidatesFromPool} candidates from talent pool
                              </Typography>
                              {results.recruiterEfficiencyFactor < 0.9 && (
                                <Typography
                                  variant="body2"
                                  sx={{ fontSize: "0.875rem", color: "#dc2626" }}
                                >
                                  • ⚠️ Add{" "}
                                  {Math.ceil(
                                    results.baseRecruitersNeeded - inputs.recruitersAssigned
                                  )}{" "}
                                  more recruiters to reach optimal efficiency
                                </Typography>
                              )}
                              {results.timelineStress > 1.2 && (
                                <Typography
                                  variant="body2"
                                  sx={{ fontSize: "0.875rem", color: "#dc2626" }}
                                >
                                  • ⚠️ Consider extending timeline by{" "}
                                  {Math.ceil(
                                    (parseFloat(results.timelineStress) - 1) *
                                      results.baseTimeToFill
                                  )}{" "}
                                  days
                                </Typography>
                              )}
                              {results.shortage > 0 && (
                                <Typography
                                  variant="body2"
                                  sx={{ fontSize: "0.875rem", color: "#dc2626" }}
                                >
                                  • 💰 Prepare programmatic advertising budget of{" "}
                                  {formatCurrency(results.programmaticBudget, "USD", "en-US")}
                                </Typography>
                              )}
                              {!results.needsProgrammatic && (
                                <Typography
                                  variant="body2"
                                  sx={{ fontSize: "0.875rem", color: "#059669" }}
                                >
                                  • ✅ No external advertising required
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </Grid>

                        {/* Process Execution */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 2, backgroundColor: "#FEF3C7", borderRadius: 1, mb: 2 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 1, color: "#92400E" }}
                            >
                              ⚡ Process Execution
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Target completion: {results.actualTimeToFill} days
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Sourcing phase: {results.sourcingTime} days
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Screening phase: {results.screeningTime} days
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Interview phase: {results.interviewTime} days
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Monitor {results.funnelConversion.overall}% funnel conversion
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>

                        {/* Success Monitoring */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 2, backgroundColor: "#f8fafc", borderRadius: 1, mb: 2 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 1, color: "#059669" }}
                            >
                              📊 Success Monitoring
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Track candidate pool utilization:{" "}
                                {Math.round(
                                  (results.candidatesFromPool / results.effectivePoolSize) * 100
                                )}
                                %
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Maintain recruiter efficiency above 0.9x
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Monitor risk level: {results.riskLevel} ({results.confidenceScore}
                                % confidence)
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Weekly progress reviews recommended
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Adjust parameters if conversion rates drop below{" "}
                                {Math.round(results.funnelConversion.overall * 0.8)}%
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>

                        {/* Risk Mitigation */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 2, backgroundColor: "#FEF2F2", borderRadius: 1, mb: 2 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 1, color: "#B91C1C" }}
                            >
                              🛡️ Risk Mitigation
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              {results.riskLevel === "High" && (
                                <>
                                  <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                    • High risk scenario - implement contingency plans
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                    • Consider backup recruitment channels
                                  </Typography>
                                </>
                              )}
                              {results.shortage > 0 && (
                                <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                  • Prepare alternative sourcing strategies
                                </Typography>
                              )}
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Build 20% buffer time for unexpected delays
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Establish weekly checkpoint meetings
                              </Typography>
                              <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                                • Document lessons learned for future scenarios
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  )}

                  {/* Tab 3: Success Metrics */}
                  {activeTab === 2 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: "#1e40af", mb: 2 }}>
                        📈 Success Metrics & KPIs
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 3, fontSize: "0.875rem" }}
                      >
                        Key performance indicators to track and measure the success of your hiring
                        scenario.
                      </Typography>

                      {/* Primary Metrics */}
                      <Grid container spacing={2} sx={{ mb: 3 }}>
                        <Grid item xs={12} md={3}>
                          <Box
                            sx={{
                              p: 2,
                              border: "1px solid #e5e7eb",
                              borderRadius: 2,
                              textAlign: "center",
                              backgroundColor: "#f8fafc",
                            }}
                          >
                            <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, color: "#1e40af", mb: 0.5 }}
                            >
                              {results.confidenceScore}%
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                mb: 0.5,
                                fontSize: "0.875rem",
                                color: "#374151",
                              }}
                            >
                              Confidence Score
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem" }}
                            >
                              Prediction reliability
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Box
                            sx={{
                              p: 2,
                              border: "1px solid #e5e7eb",
                              borderRadius: 2,
                              textAlign: "center",
                              backgroundColor: "#f8fafc",
                            }}
                          >
                            <Typography
                              variant="h4"
                              sx={{
                                fontWeight: 700,
                                color: results.riskLevel === "Low" ? "#059669" : "#1e40af",
                                mb: 0.5,
                              }}
                            >
                              {results.riskLevel}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                mb: 0.5,
                                fontSize: "0.875rem",
                                color: "#374151",
                              }}
                            >
                              Risk Level
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem" }}
                            >
                              Scenario complexity
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Box
                            sx={{
                              p: 2,
                              border: "1px solid #e5e7eb",
                              borderRadius: 2,
                              textAlign: "center",
                              backgroundColor: "#f8fafc",
                            }}
                          >
                            <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, color: "#1e40af", mb: 0.5 }}
                            >
                              {Math.round(
                                (results.candidatesFromPool / inputs.numberOfPositions) * 100
                              )}
                              %
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                mb: 0.5,
                                fontSize: "0.875rem",
                                color: "#374151",
                              }}
                            >
                              Pool Coverage
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem" }}
                            >
                              Internal fulfillment
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Box
                            sx={{
                              p: 2,
                              border: "1px solid #e5e7eb",
                              borderRadius: 2,
                              textAlign: "center",
                              backgroundColor: "#f8fafc",
                            }}
                          >
                            <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, color: "#059669", mb: 0.5 }}
                            >
                              {results.funnelConversion.overall}%
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                mb: 0.5,
                                fontSize: "0.875rem",
                                color: "#374151",
                              }}
                            >
                              Overall Conversion
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem" }}
                            >
                              End-to-end success rate
                            </Typography>
                          </Box>
                        </Grid>
                      </Grid>

                      {/* Detailed KPIs */}
                      <Grid container spacing={2}>
                        {/* Hiring Funnel Performance */}
                        <Grid item xs={12} md={6}>
                          <Box
                            sx={{
                              p: 3,
                              backgroundColor: "#f8fafc",
                              borderRadius: 2,
                              border: "1px solid #e5e7eb",
                            }}
                          >
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 2, color: "#1e40af", fontSize: "1rem" }}
                            >
                              🔄 Hiring Funnel Performance
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Sourcing Rate:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#1e40af", fontSize: "0.875rem" }}
                                >
                                  {results.funnelConversion.sourcing}%
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Screening Rate:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#1e40af", fontSize: "0.875rem" }}
                                >
                                  {results.funnelConversion.screening}%
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Interview Rate:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#1e40af", fontSize: "0.875rem" }}
                                >
                                  {results.funnelConversion.interview}%
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  pt: 1,
                                  borderTop: "1px solid #e5e7eb",
                                }}
                              >
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#374151" }}
                                >
                                  Overall Success:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#059669", fontSize: "0.875rem" }}
                                >
                                  {results.funnelConversion.overall}%
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Grid>

                        {/* Resource Utilization */}
                        <Grid item xs={12} md={6}>
                          <Box
                            sx={{
                              p: 3,
                              backgroundColor: "#f8fafc",
                              borderRadius: 2,
                              border: "1px solid #e5e7eb",
                            }}
                          >
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 2, color: "#1e40af", fontSize: "1rem" }}
                            >
                              ⚡ Resource Utilization
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Recruiter Efficiency:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 700,
                                    color:
                                      results.recruiterEfficiencyFactor >= 0.9
                                        ? "#059669"
                                        : "#dc2626",
                                  }}
                                >
                                  {results.recruiterEfficiencyFactor}x
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Timeline Stress:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 700,
                                    color:
                                      parseFloat(results.timelineStress) <= 1.2
                                        ? "#059669"
                                        : "#dc2626",
                                  }}
                                >
                                  {results.timelineStress}x
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Pool Utilization:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#059669" }}
                                >
                                  {Math.round(
                                    (results.candidatesFromPool / results.effectivePoolSize) * 100
                                  )}
                                  %
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  pt: 1,
                                  borderTop: "1px solid #D1FAE5",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  Capacity Score:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 700,
                                    color:
                                      results.recruiterEfficiencyFactor >= 0.9 &&
                                      parseFloat(results.timelineStress) <= 1.2
                                        ? "#059669"
                                        : "#1e40af",
                                    fontSize: "1.1rem",
                                  }}
                                >
                                  {results.recruiterEfficiencyFactor >= 0.9 &&
                                  parseFloat(results.timelineStress) <= 1.2
                                    ? "Optimal"
                                    : "Needs Attention"}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Grid>

                        {/* Financial Metrics */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 2, backgroundColor: "#FEF3C7", borderRadius: 1 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 2, color: "#92400E" }}
                            >
                              💰 Financial Metrics
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  External Budget:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#92400E" }}
                                >
                                  {results.needsProgrammatic
                                    ? formatCurrency(results.programmaticBudget, "USD", "en-US")
                                    : "$0"}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Cost Per Application:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#92400E" }}
                                >
                                  {formatCurrency(results.estimatedCPA, "USD", "en-US")}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Cost Per Hire:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#92400E" }}
                                >
                                  {results.needsProgrammatic
                                    ? formatCurrency(
                                        Math.round(results.programmaticBudget / results.shortage),
                                        "USD",
                                        "en-US"
                                      )
                                    : "$0"}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  pt: 1,
                                  borderTop: "1px solid #FDE68A",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  Budget Status:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 700,
                                    color: !results.needsProgrammatic ? "#059669" : "#92400E",
                                    fontSize: "1.1rem",
                                  }}
                                >
                                  {!results.needsProgrammatic
                                    ? "No External Cost"
                                    : "External Required"}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Grid>

                        {/* Timeline Metrics */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ p: 2, backgroundColor: "#f8fafc", borderRadius: 1 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, mb: 2, color: "#1e40af" }}
                            >
                              ⏱️ Timeline Metrics
                            </Typography>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Sourcing Phase:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#1e40af" }}
                                >
                                  {results.sourcingTime} days
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Screening Phase:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#1e40af" }}
                                >
                                  {results.screeningTime} days
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  Interview Phase:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 700, color: "#1e40af" }}
                                >
                                  {results.interviewTime} days
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  pt: 1,
                                  borderTop: "1px solid #E9D5FF",
                                }}
                              >
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  Total Timeline:
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: 700,
                                    color: "#1e40af",
                                    fontSize: "1.1rem",
                                  }}
                                >
                                  {results.actualTimeToFill} days
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Grid>
                      </Grid>

                      {/* Success Benchmarks */}
                      <Box
                        sx={{
                          mt: 3,
                          p: 2,
                          backgroundColor: "#F8FAFC",
                          borderRadius: 1,
                          border: "1px solid #E2E8F0",
                        }}
                      >
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 600, mb: 2, color: "#1e40af" }}
                        >
                          🎯 Success Benchmarks & Targets
                        </Typography>
                        <Grid container spacing={3}>
                          <Grid item xs={12} md={4}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, mb: 1, color: "#374151" }}
                            >
                              Quality Targets:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ display: "block", fontSize: "0.75rem" }}
                            >
                              • Maintain funnel conversion above{" "}
                              {Math.round(results.funnelConversion.overall * 0.9)}%<br />
                              • Keep candidate quality score above 70%
                              <br />• Achieve offer acceptance rate of 80%+
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, mb: 1, color: "#374151" }}
                            >
                              Efficiency Targets:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ display: "block", fontSize: "0.75rem" }}
                            >
                              • Recruiter efficiency above 0.9x
                              <br />
                              • Timeline stress below 1.3x
                              <br />• Pool utilization above 60%
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, mb: 1, color: "#374151" }}
                            >
                              Risk Thresholds:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ display: "block", fontSize: "0.75rem" }}
                            >
                              • Confidence score above 70%
                              <br />
                              • Risk level at Medium or below
                              <br />• Shortage percentage under 30%
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Collapse>
            </Box>
          </Card>

          {/* Collapsible Methodology Section */}
          <Card
            sx={{
              mb: 3,
              borderRadius: 2,
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              border: "1px solid #e5e7eb",
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <Box
                onClick={() => setShowMethodology(!showMethodology)}
                sx={{
                  p: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "#F9FAFB" },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#374151" }}>
                  📋 Analysis Methodology & Data Sources
                </Typography>
                <Box
                  sx={{
                    transform: showMethodology ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                >
                  <ExpandMore />
                </Box>
              </Box>
              <Collapse in={showMethodology}>
                <Box sx={{ p: 2, borderTop: "1px solid #e5e7eb" }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 600, mb: 1.5, color: "#1e40af", fontSize: "0.875rem" }}
                      >
                        🔍 Calculation Methodology
                      </Typography>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                          >
                            1. Pool Analysis:
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontSize: "0.75rem", display: "block" }}
                          >
                            {results.activeCandidatePool} active → {results.effectivePoolSize}{" "}
                            quality → {results.candidatesFromPool} available
                            <br />
                            Shortage: {inputs.numberOfPositions} - {results.candidatesFromPool} ={" "}
                            {results.shortage}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                          >
                            2. Funnel Conversion:
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontSize: "0.75rem", display: "block" }}
                          >
                            Sourcing: {results.funnelConversion.sourcing}% • Screening:{" "}
                            {results.funnelConversion.screening}%<br />
                            Interview: {results.funnelConversion.interview}% • Overall:{" "}
                            {results.funnelConversion.overall}%
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                          >
                            3. Resource Modeling:
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontSize: "0.75rem", display: "block" }}
                          >
                            Base: {results.baseTimeToFill}d • Efficiency:{" "}
                            {results.recruiterEfficiencyFactor}x<br />
                            Stress: {results.timelineStress}x • Final: {results.actualTimeToFill}d
                          </Typography>
                        </Box>
                        {results.needsProgrammatic && (
                          <Box>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                            >
                              4. Budget Calculation:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block" }}
                            >
                              {results.shortage} positions ×{" "}
                              {Math.round(100 / results.funnelConversion.overall)}x multiplier
                              <br />= {results.applicationsNeeded} apps ×{" "}
                              {formatCurrency(results.estimatedCPA, "USD", "en-US")} ={" "}
                              {formatCurrency(results.programmaticBudget, "USD", "en-US")}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 600, mb: 1.5, color: "#059669", fontSize: "0.875rem" }}
                      >
                        📊 Data Sources & Benchmarks
                      </Typography>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                          >
                            Industry Benchmarks:
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontSize: "0.75rem", display: "block" }}
                          >
                            • Pool sizes by industry and location
                            <br />
                            • Conversion rates from ATS historical data
                            <br />• Time-to-fill standards by role complexity
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                          >
                            Market Data:
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontSize: "0.75rem", display: "block" }}
                          >
                            • Cost-per-application by geography
                            <br />
                            • Salary benchmarks and bill rates
                            <br />• Competition levels and market conditions
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 0.5 }}
                          >
                            Risk Assessment:
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontSize: "0.75rem", display: "block" }}
                          >
                            • Weighted scoring: Shortage (40%), Timeline (35%), Resources (25%)
                            <br />• Confidence intervals based on data quality and market volatility
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Risk Assessment Framework - Full Width */}
                    <Grid item xs={12}>
                      <Box
                        sx={{
                          p: 2,
                          bgcolor: "#faf5ff",
                          borderRadius: 1,
                          border: "1px solid #e9d5ff",
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, mb: 1.5, color: "#1e40af", fontSize: "0.875rem" }}
                        >
                          ⚖️ Risk Assessment Framework
                        </Typography>
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={4}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block" }}
                            >
                              <strong>Shortage Impact (40%):</strong>
                              <br />
                              {results.shortagePercentage}% →{" "}
                              {results.shortagePercentage > 40
                                ? "High"
                                : results.shortagePercentage > 20
                                  ? "Medium"
                                  : "Low"}{" "}
                              risk
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block" }}
                            >
                              <strong>Timeline Stress (35%):</strong>
                              <br />
                              {results.timelineStress}x →{" "}
                              {parseFloat(results.timelineStress) > 1.4
                                ? "High"
                                : parseFloat(results.timelineStress) > 1.2
                                  ? "Medium"
                                  : "Low"}{" "}
                              risk
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block" }}
                            >
                              <strong>Resource Adequacy (25%):</strong>
                              <br />
                              {results.recruiterEfficiencyFactor}x →{" "}
                              {parseFloat(results.recruiterEfficiencyFactor) < 0.7
                                ? "High"
                                : parseFloat(results.recruiterEfficiencyFactor) < 0.9
                                  ? "Medium"
                                  : "Low"}{" "}
                              risk
                            </Typography>
                          </Grid>
                        </Grid>
                        <Box
                          sx={{
                            mt: 1.5,
                            p: 1.5,
                            bgcolor: "white",
                            borderRadius: 1,
                            textAlign: "center",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700,
                              color:
                                results.riskLevel === "Low"
                                  ? "#059669"
                                  : results.riskLevel === "Medium"
                                    ? "#1e40af"
                                    : "#dc2626",
                              fontSize: "0.875rem",
                            }}
                          >
                            Overall Assessment: {results.riskLevel} Risk ({results.confidenceScore}%
                            confidence)
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* Detailed Calculation Steps */}
                    <Grid item xs={12}>
                      <Box
                        sx={{
                          p: 2,
                          bgcolor: "#f8fafc",
                          borderRadius: 1,
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, mb: 1.5, color: "#1e40af", fontSize: "0.875rem" }}
                        >
                          🧮 Step-by-Step Calculation Process
                        </Typography>
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 1 }}
                            >
                              Candidate Pool Analysis:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block", mb: 1 }}
                            >
                              Base Pool: {Math.round(results.activeCandidatePool / 0.7)} → Active:{" "}
                              {results.activeCandidatePool}
                              <br />
                              Quality Filter (70%): {results.activeCandidatePool} →{" "}
                              {results.effectivePoolSize}
                              <br />
                              Utilization (
                              {Math.round(
                                (results.candidatesFromPool / results.effectivePoolSize) * 100
                              )}
                              %): {results.effectivePoolSize} → {results.candidatesFromPool}
                            </Typography>

                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 1 }}
                            >
                              Timeline Calculations:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block" }}
                            >
                              Industry Standard: {results.baseTimeToFill} days
                              <br />
                              Stress Factor: {results.timelineStress}x (Target:{" "}
                              {inputs.desiredTimeToHire}d)
                              <br />
                              Recruiter Impact: {results.recruiterEfficiencyFactor}x efficiency
                              <br />
                              Final Timeline: {results.actualTimeToFill} days
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 1 }}
                            >
                              Cost Modeling:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block", mb: 1 }}
                            >
                              Base CPA: ${Math.round(results.estimatedCPA * 0.8)} → Adjusted:{" "}
                              {formatCurrency(results.estimatedCPA, "USD", "en-US")}
                              <br />
                              Location Multiplier:{" "}
                              {inputs.location.includes("CA")
                                ? "1.3x"
                                : inputs.location.includes("NY")
                                  ? "1.2x"
                                  : "1.0x"}
                              <br />
                              Seniority Adjustment:{" "}
                              {inputs.seniority === "Entry Level"
                                ? "0.8x"
                                : inputs.seniority === "Senior Level"
                                  ? "1.4x"
                                  : "1.0x"}
                            </Typography>

                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, fontSize: "0.8rem", mb: 1 }}
                            >
                              Confidence Scoring:
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.75rem", display: "block" }}
                            >
                              Base Confidence: 85%
                              <br />
                              Shortage Penalty: -
                              {results.shortagePercentage > 50
                                ? "20"
                                : results.shortagePercentage > 25
                                  ? "10"
                                  : "0"}{" "}
                              points
                              <br />
                              Timeline Penalty: -
                              {parseFloat(results.timelineStress) > 1.5
                                ? "15"
                                : parseFloat(results.timelineStress) > 1.2
                                  ? "8"
                                  : "0"}{" "}
                              points
                              <br />
                              Final Score: {results.confidenceScore}%
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Collapse>
            </CardContent>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default ScenarioPlanner;
