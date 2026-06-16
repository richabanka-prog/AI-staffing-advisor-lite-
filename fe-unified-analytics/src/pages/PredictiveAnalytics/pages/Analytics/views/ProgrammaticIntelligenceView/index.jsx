import { useMemo, useState } from "react";
import styled from "styled-components";
import { DollarSign, Calendar, BarChart3, ArrowUpDown, Search } from "lucide-react";

import Chart from "../../../../../../components/common/Chart";
import SourceAndFunnelWidget from "../../../../../../widgets/PredictiveAnalytics/analytics/SourceAndFunnel";
import Datepicker from "../../../../../../components/common/Datepicker";
import UdsDropdown from "../../../../../../components/common/Dropdown";
import AddFiltersButton from "../../components/AddFiltersButton";
import LocalFilterChips from "../../components/AddFiltersButton/LocalFilterChips";
import { getFilterSections } from "../../components/AddFiltersButton/configs";
import { AnalyticsContainer, ContentContainer, Row } from "../../styles";
import KpiTrendCard from "../../components/KpiTrendCard";
import { parseDateToCurrentTimezone } from "../../../../../../utils/dateHelpers";
import InfoTooltip from "../../../Overview/views/ManagerView/components/v3/shared/InfoTooltip";

// Section card for Fillability Trend and Active Campaigns
const SectionCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  margin: 0;
  padding: 0;
`;

const ChartContainer = styled.div`
  width: 100%;
  height: 207px;
`;

const AnalyticsWidgetCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: visible;
`;

const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const WidgetTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
`;

const WidgetTitle = styled.div`
  color: #3d4759;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  white-space: nowrap;
`;

const WidgetSubtitle = styled.div`
  color: #718096;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 20px;
`;

const SearchField = styled.div`
  width: 210px;
  height: 36px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  flex-shrink: 0;
`;

const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: #3d4759;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;

  &::placeholder {
    color: #718096;
  }
`;

const SourcePerformanceTable = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid #e2e8f0;
`;

const SourcePerformanceGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(160px, 1.4fr) repeat(5, minmax(120px, 1fr));
  align-items: center;
  gap: 16px;
  min-width: 860px;
`;

const SourceHeaderRow = styled(SourcePerformanceGrid)`
  padding: 12px 0;
  color: #718096;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

const SourceDataRow = styled(SourcePerformanceGrid)`
  padding: 14px 0;
  border-top: 1px solid #e2e8f0;
  color: #3d4759;
  font-size: 14px;
  line-height: 20px;
`;

const SourceName = styled.span`
  display: block;
  min-width: 0;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #3d4759;
  font-weight: 500;
`;

const SourceMetric = styled.span`
  color: #3d4759;
`;

const StatusPill = styled.span`
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  color: #3d4759;
  background: #ffffff;
  font-size: 12px;
  line-height: 18px;
`;

const RiskChartHolder = styled.div`
  min-height: 244px;
  overflow-y: auto;
  scrollbar-width: thin;
`;

const RiskAxisStrip = styled.div`
  display: flex;
  justify-content: space-between;
  padding-left: ${({ $gutter }) => $gutter || 120}px;
  padding-right: 8px;
  margin-top: 2px;
`;

const RiskAxisTick = styled.span`
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 12px;
  color: #718096;
  line-height: 20px;
`;

const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  color: #718096;
  font-size: 12px;
  line-height: 18px;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const LegendDot = styled.span`
  width: 11px;
  height: 7px;
  border-radius: 2px;
  background: ${({ $color }) => $color};
`;

// Table styling to match Orders BreakdownTable
const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: 8px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  font-family: "SF Pro Text", sans-serif;

  thead {
    background: #ffffff;
  }

  th {
    padding: 12px 16px;
    text-align: left;
    font-weight: 600;
    color: #1a202c;
    border-bottom: 1px solid #e2e8f0;
    font-size: 13px;
    line-height: 18px;
    cursor: pointer;
    user-select: none;

    &:hover {
      background: #f7fafc;
    }
  }

  td {
    padding: 16px;
    border-bottom: 1px solid #e2e8f0;
    color: #3d4759;
  }

  .numeric {
    text-align: right;
  }
`;

const SortIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 4px;
  color: #718096;
  vertical-align: middle;
`;

const TableHeaderCell = styled.th`
  cursor: pointer;
  user-select: none;

  &:hover {
    background: #f7fafc;
  }
`;

const ProgressBar = styled.div`
  height: 6px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
  margin-top: 4px;

  & > div {
    height: 100%;
    background: #4792ff;
  }
`;

const TwoColumnLayout = styled.div`
  display: flex;
  gap: 1.5rem;

  @media (max-width: 1200px) {
    flex-direction: column;
  }
`;

const SourceFunnelCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
`;

const SourceTableHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const ClientSelectButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 16px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  background: #ffffff;
  color: #3d4759;
  font-size: 14px;
  font-weight: 500;
  cursor: default;

  &::after {
    content: "";
    width: 0;
    height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 5px solid #718096;
  }
`;

const SpendProgress = styled.div`
  min-width: 220px;
`;

const SpendProgressTrack = styled.div`
  height: 6px;
  background: #e4e8ff;
  border-radius: 100px;
  overflow: hidden;
  margin-bottom: 6px;

  & > div {
    height: 100%;
    background: #3d5afe;
    border-radius: inherit;
  }
`;

const SpendCaption = styled.div`
  color: #718096;
  font-size: 14px;
  line-height: 20px;
`;

const StatusText = styled.span`
  color: #388e3c;
`;

const CHART_01 = "#525DC2";
const CHART_04 = "#82B2F9";
const RISK_CHART_LEFT_GUTTER = 120;
const RISK_AXIS_TICKS = Array.from({ length: 11 }, (_, index) => index * 10);

const SOURCE_DIMENSIONS = [
  { key: "publisher", label: "Publisher", placeholder: "Search publisher" },
  { key: "client", label: "Client", placeholder: "Search client" },
  { key: "orderCategory", label: "Order category", placeholder: "Search order category" },
  { key: "location", label: "Location", placeholder: "Search location" },
];

const RISK_CLIENT_OPTIONS = [
  { key: "all", label: "All clients" },
  { key: "adecco", label: "Adecco Switzerland" },
  { key: "randstad", label: "Randstad Enterprise" },
  { key: "manpower", label: "Manpower Group" },
  { key: "swisslog", label: "Swisslog Healthcare" },
  { key: "global", label: "Global Talent Solutions" },
];

// Dummy data
const FILLABILITY_TREND_DATA = [
  { date: "2 aug", value: 58 },
  { date: "4 aug", value: 58 },
  { date: "6 aug", value: 58 },
  { date: "8 aug", value: 55 },
  { date: "10 aug", value: 55 },
  { date: "12 aug", value: 49 },
  { date: "14 aug", value: 47 },
  { date: "16 aug", value: 49 },
  { date: "18 aug", value: 49 },
  { date: "20 aug", value: 49 },
];

const SOURCE_PERFORMANCE_DATA = {
  publisher: [
    {
      name: "Indeed",
      spend: "$12,450",
      applications: 382,
      cpa: "$32",
      conversionRate: "18%",
      status: "Strong",
    },
    {
      name: "LinkedIn",
      spend: "$9,800",
      applications: 215,
      cpa: "$46",
      conversionRate: "11%",
      status: "Needs attention",
    },
    {
      name: "ZipRecruiter",
      spend: "$7,200",
      applications: 198,
      cpa: "$36",
      conversionRate: "14%",
      status: "Stable",
    },
    {
      name: "Monster",
      spend: "$5,600",
      applications: 112,
      cpa: "$50",
      conversionRate: "9%",
      status: "Needs attention",
    },
    {
      name: "Jooble",
      spend: "$4,900",
      applications: 176,
      cpa: "$28",
      conversionRate: "16%",
      status: "Strong",
    },
    {
      name: "Talent.com",
      spend: "$6,300",
      applications: 149,
      cpa: "$42",
      conversionRate: "12%",
      status: "Stable",
    },
  ],
  client: [
    {
      name: "Adecco Switzerland",
      spend: "$18,200",
      applications: 418,
      cpa: "$44",
      conversionRate: "13%",
      status: "Stable",
    },
    {
      name: "Randstad Enterprise",
      spend: "$15,650",
      applications: 366,
      cpa: "$43",
      conversionRate: "14%",
      status: "Strong",
    },
    {
      name: "International Workforce Management Group",
      spend: "$13,900",
      applications: 284,
      cpa: "$49",
      conversionRate: "10%",
      status: "Needs attention",
    },
  ],
  orderCategory: [
    {
      name: "Warehouse operations",
      spend: "$11,800",
      applications: 310,
      cpa: "$38",
      conversionRate: "16%",
      status: "Strong",
    },
    {
      name: "Healthcare support",
      spend: "$8,900",
      applications: 178,
      cpa: "$50",
      conversionRate: "9%",
      status: "Needs attention",
    },
    {
      name: "Manufacturing",
      spend: "$9,420",
      applications: 222,
      cpa: "$42",
      conversionRate: "12%",
      status: "Stable",
    },
  ],
  location: [
    {
      name: "Zurich",
      spend: "$10,400",
      applications: 264,
      cpa: "$39",
      conversionRate: "15%",
      status: "Strong",
    },
    {
      name: "Geneva",
      spend: "$7,600",
      applications: 148,
      cpa: "$51",
      conversionRate: "8%",
      status: "Needs attention",
    },
    {
      name: "Basel",
      spend: "$6,950",
      applications: 172,
      cpa: "$40",
      conversionRate: "13%",
      status: "Stable",
    },
  ],
};

const PROGRAMMATIC_RISK_ROWS = [
  { riskType: "Budget risk", other: 62, high: 38, total: 21 },
  { riskType: "CPA risk", other: 55, high: 45, total: 20 },
  { riskType: "Publisher risk", other: 78, high: 22, total: 18 },
  { riskType: "Time to fill risk", other: 46, high: 54, total: 24 },
  { riskType: "Application volume risk", other: 70, high: 30, total: 20 },
  { riskType: "Strategy risk", other: 77, high: 23, total: 22 },
].map((row) => ({
  ...row,
  highCount: Math.round((row.total * row.high) / 100),
  otherCount: row.total - Math.round((row.total * row.high) / 100),
}));

const KPI_TREND_DATES = [
  "2025-08-02",
  "2025-08-04",
  "2025-08-06",
  "2025-08-08",
  "2025-08-10",
  "2025-08-12",
  "2025-08-14",
  "2025-08-16",
  "2025-08-18",
  "2025-08-20",
];

const buildKpiTrendData = ({ key, currentValues, previousValue, overallValue }) => [
  {
    "Event Date": "2025-07-20",
    "Prev Current": "Previous",
    [key]: previousValue,
    ...(overallValue !== undefined ? { [`overall_${key}`]: overallValue } : {}),
    Currency: "$",
  },
  ...currentValues.map((value, index) => ({
    "Event Date": KPI_TREND_DATES[index],
    "Prev Current": "Current",
    [key]: value,
    ...(overallValue !== undefined ? { [`overall_${key}`]: overallValue } : {}),
    Currency: "$",
  })),
];

const ACTIVE_CAMPAIGNS = [
  {
    id: 1,
    name: "Mid-Atlantic - Professional",
    jobId: "GIG054307",
    sources: "Indeed, LinkedIn",
    budgetProgress: 67,
    spend: "$12,500",
    goal: "$18,700",
    applies: 245,
    cpa: "$51.02",
    fillRate: "68%",
  },
  {
    id: 2,
    name: "Northeast - Entry Level",
    jobId: "GIG054308",
    sources: "Talroo, Indeed",
    budgetProgress: 45,
    spend: "$8,200",
    goal: "$18,000",
    applies: 156,
    cpa: "$52.56",
    fillRate: "54%",
  },
  {
    id: 3,
    name: "Southwest - Seasonal",
    jobId: "GIG054309",
    sources: "LinkedIn",
    budgetProgress: 82,
    spend: "$15,700",
    goal: "$19,100",
    applies: 189,
    cpa: "$83.06",
    fillRate: "72%",
  },
];

const KPI_CARDS = [
  {
    title: "Budget utilization",
    data: buildKpiTrendData({
      key: "budget_utilization",
      previousValue: 0.657,
      currentValues: [0.63, 0.64, 0.65, 0.66, 0.665, 0.66, 0.65, 0.648, 0.655, 0.67],
      overallValue: 0.67,
    }),
    valueKey: "budget_utilization",
    overallKey: "overall_budget_utilization",
    format: "percent0",
    icon: <DollarSign size={18} />,
    iconColor: "#388E3C",
  },
  {
    title: "Avg CPH",
    data: buildKpiTrendData({
      key: "avg_cph",
      previousValue: 1208,
      currentValues: [1120, 1148, 1175, 1195, 1210, 1204, 1182, 1170, 1196, 1232],
      overallValue: 1232,
    }),
    valueKey: "avg_cph",
    overallKey: "overall_avg_cph",
    format: "currency",
    icon: <DollarSign size={18} />,
    iconColor: "#388E3C",
  },
  {
    title: "Fill rate",
    data: buildKpiTrendData({
      key: "fill_rate",
      previousValue: 23.04,
      currentValues: [20.5, 21.1, 21.8, 22.3, 22.6, 22.5, 23, 23.7, 23.8, 23.5],
      overallValue: 23.5,
    }),
    valueKey: "fill_rate",
    overallKey: "overall_fill_rate",
    format: "decimal1",
    unit: "days",
    icon: <Calendar size={18} />,
    iconColor: "#3D5AFE",
  },
  {
    title: "Total spend",
    data: buildKpiTrendData({
      key: "total_spend",
      previousValue: 420344,
      currentValues: [
        438000, 432000, 426000, 421000, 416000, 412100, 407500, 412000, 412500, 412100,
      ],
      overallValue: 412100,
    }),
    valueKey: "total_spend",
    overallKey: "overall_total_spend",
    format: "currencyCompact1",
    icon: <BarChart3 size={18} />,
    iconColor: "#F57C00",
    diffType: "reverse",
  },
];

const SOURCE_EFFECTIVENESS_ROWS = [
  {
    publisher: "Indeed",
    spend: "$18,900",
    spendPercent: 52,
    cpc: "$22",
    cpa: "$22",
    cph: "$22",
    hires: 21,
    status: "Effective",
  },
  {
    publisher: "LinkedIn",
    spend: "$18,900",
    spendPercent: 88,
    cpc: "$27",
    cpa: "$27",
    cph: "$27",
    hires: 3,
    status: "Effective",
  },
  {
    publisher: "Glassdoor",
    spend: "$18,900",
    spendPercent: 22,
    cpc: "$33",
    cpa: "$33",
    cph: "$33",
    hires: 23,
    status: "Effective",
  },
  {
    publisher: "Ziprecruiter",
    spend: "$18,900",
    spendPercent: 84,
    cpc: "$40",
    cpa: "$40",
    cph: "$40",
    hires: 4,
    status: "Effective",
  },
];

const SOURCE_AND_FUNNEL_SOURCE_CONFIG = {
  title: "Compare sources by",
  sourceKey: "Source",
  sourceUpdateKey: "sourceAndFunnelSourceType",
  tableSourceUpdateKey: "tableSourceType",
  options: [
    {
      key: "Total Spend",
      display: "Spend",
      type: "currency",
      suffix: "",
      label: "Avg spend",
    },
    {
      key: "Cost Per Apply",
      display: "CPA",
      type: "currency",
      suffix: "",
      label: "Avg CPA",
    },
    {
      key: "Fill Probability",
      display: "Fill probability",
      type: "percentage",
      suffix: "%",
      label: "Avg fill probability",
    },
    {
      key: "Average Time to Fill(in days)",
      display: "Time to fill",
      type: "average",
      suffix: "days",
      label: "Avg time to fill",
    },
  ],
};

const SOURCE_AND_FUNNEL_SOURCE_DATA = [
  {
    Source: "Indeed",
    "Total Spend": 18900,
    "Cost Per Apply": 22,
    "Fill Probability": 68,
    "Average Time to Fill(in days)": 23,
    Currency: "$",
  },
  {
    Source: "LinkedIn",
    "Total Spend": 16400,
    "Cost Per Apply": 27,
    "Fill Probability": 61,
    "Average Time to Fill(in days)": 26,
    Currency: "$",
  },
  {
    Source: "Glassdoor",
    "Total Spend": 9200,
    "Cost Per Apply": 33,
    "Fill Probability": 55,
    "Average Time to Fill(in days)": 31,
    Currency: "$",
  },
  {
    Source: "Ziprecruiter",
    "Total Spend": 14100,
    "Cost Per Apply": 40,
    "Fill Probability": 47,
    "Average Time to Fill(in days)": 35,
    Currency: "$",
  },
  {
    Source: "Talroo",
    "Total Spend": 11750,
    "Cost Per Apply": 29,
    "Fill Probability": 58,
    "Average Time to Fill(in days)": 28,
    Currency: "$",
  },
];

const SOURCE_AND_FUNNEL_FUNNEL_CONFIG = {
  title: "Hiring funnel",
  titleKey: "Funnel Stage",
  statKey: "Original Values",
  dropKey: "Original value drop from previous state",
  backfillStatKey: "Total Values",
  backfillDropKey: "Total value drop from previous state",
  withdrawsKey: "Withdrawn",
};

const SOURCE_AND_FUNNEL_FUNNEL_DATA = [
  {
    "Funnel Stage": "Clicks",
    "Original Values": 84556,
    "Original value drop from previous state": "",
    "Total Values": 89220,
    "Total value drop from previous state": "",
  },
  {
    "Funnel Stage": "Applies",
    "Original Values": 54556,
    "Original value drop from previous state": "30,000",
    "Total Values": 58340,
    "Total value drop from previous state": "30,880",
  },
  {
    "Funnel Stage": "Interview",
    "Original Values": 24456,
    "Original value drop from previous state": "30,100",
    "Total Values": 27640,
    "Total value drop from previous state": "30,700",
  },
  {
    "Funnel Stage": "Offer",
    "Original Values": 14221,
    "Original value drop from previous state": "10,235",
    "Total Values": 16510,
    "Total value drop from previous state": "11,130",
  },
  {
    "Funnel Stage": "Hired",
    "Original Values": 8210,
    "Original value drop from previous state": "6,011",
    "Total Values": 9450,
    "Total value drop from previous state": "7,060",
  },
  {
    "Funnel Stage": "Withdrawn",
    "Original Values": 3245,
    "Original value drop from previous state": "",
    "Total Values": 4010,
    "Total value drop from previous state": "",
  },
];

const FiltersWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;

  .Predictive__Datepicker {
    white-space: nowrap;
  }
`;

const FilterRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const buildProgrammaticRiskOptions = ({ rows, onRiskTypeSelect }) => ({
  chart: {
    type: "bar",
    height: Math.max(220, rows.length * 32 + 24),
    marginLeft: RISK_CHART_LEFT_GUTTER,
    marginRight: 8,
    marginBottom: 4,
    spacingBottom: 0,
    backgroundColor: "transparent",
  },
  credits: { enabled: false },
  title: { text: "" },
  legend: { enabled: false },
  xAxis: {
    categories: rows.map((row) => row.riskType),
    lineColor: "#e2e8f0",
    labels: {
      style: {
        color: "#718096",
        fontSize: "14px",
        fontFamily: "SF Pro Text",
      },
    },
  },
  yAxis: {
    min: 0,
    max: 100,
    tickInterval: 10,
    title: { text: "" },
    labels: { enabled: false },
    lineWidth: 0,
    tickLength: 0,
    gridLineColor: "#e2e8f0",
    stackLabels: { enabled: false },
  },
  tooltip: {
    shared: false,
    useHTML: true,
    outside: true,
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    borderRadius: 4,
    borderWidth: 1,
    shadow: true,
    style: {
      padding: "12px",
      fontFamily: "'SF Pro Text', sans-serif",
    },
    formatter: function () {
      const row = rows.find((item) => item.riskType === this.x);
      if (!row) return "";

      const seriesColor = this.series.color;
      const seriesName = this.series.name;
      const percentage = this.y;

      return `
        <div style="font-family:'SF Pro Text',sans-serif;width:220px;">
          <div style="font-size:14px;font-weight:500;color:#1a202c;margin-bottom:8px;line-height:20px;">
            ${row.riskType}
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:12px;line-height:18px;">
            <div style="width:8px;height:8px;background-color:${seriesColor};border-radius:2px;flex-shrink:0;"></div>
            <span style="color:#3d4759;flex:1;">${seriesName}</span>
            <span style="color:#1a202c;font-weight:500;">${percentage}%</span>
          </div>
        </div>`;
    },
  },
  plotOptions: {
    series: {
      stacking: "percent",
      borderWidth: 0,
      maxPointWidth: 20,
      pointPadding: 0.2,
      groupPadding: 0.05,
      cursor: "pointer",
      point: {
        events: {
          click: function () {
            onRiskTypeSelect?.(this.category);
          },
        },
      },
    },
    bar: {
      spacing: 2,
    },
  },
  series: [
    {
      name: "Other risks",
      data: rows.map((row) => row.other),
      color: CHART_01,
      borderRadius: 2,
    },
    {
      name: "High risks",
      data: rows.map((row) => row.high),
      color: CHART_04,
      borderRadius: 2,
    },
  ],
});

const SourceNameWithTooltip = ({ value }) => (
  <InfoTooltip body={value} placement="top">
    <SourceName>{value}</SourceName>
  </InfoTooltip>
);

const SourceEffectivenessWidget = ({ dimension, onDimensionChange, search, onSearchChange }) => {
  const selectedDimension =
    SOURCE_DIMENSIONS.find((option) => option.key === dimension) || SOURCE_DIMENSIONS[0];

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return (SOURCE_PERFORMANCE_DATA[dimension] || []).filter((row) =>
      term ? row.name.toLowerCase().includes(term) : true
    );
  }, [dimension, search]);

  return (
    <SectionCard>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <SectionTitle>Source effectiveness &amp; performance by</SectionTitle>
          <UdsDropdown
            idKey="key"
            valueKey="label"
            options={SOURCE_DIMENSIONS}
            selected={selectedDimension}
            onChange={(option) => {
              onDimensionChange(option.key);
              onSearchChange("");
            }}
            dropdownButtonStyle={{
              minWidth: 0,
              height: 36,
              borderColor: "#e2e8f0",
              borderRadius: 4,
              color: "#3d4759",
              fontSize: 14,
              lineHeight: "20px",
            }}
          />
        </div>
        <SearchField>
          <Search size={16} color="#718096" />
          <SearchInput
            placeholder={selectedDimension.placeholder}
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </SearchField>
      </div>
      <div style={{ fontSize: "13px", color: "#718096", marginBottom: "16px" }}>
        Compare source performance across key programmatic hiring metrics
      </div>
      <TableWrapper>
        <Table>
          <thead>
            <tr>
              <th>{selectedDimension.label}</th>
              <th>Spend</th>
              <th>Applications</th>
              <th>CPA</th>
              <th>Conversion rate</th>
              <th>Performance status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.spend}</td>
                <td>{row.applications}</td>
                <td>{row.cpa}</td>
                <td>{row.conversionRate}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </SectionCard>
  );
};

const ProgrammaticRisksWidget = ({ selectedClient, onClientChange, onRiskTypeSelect }) => {
  const selectedClientOption =
    RISK_CLIENT_OPTIONS.find((option) => option.key === selectedClient) || RISK_CLIENT_OPTIONS[0];

  const chartOptions = useMemo(
    () => buildProgrammaticRiskOptions({ rows: PROGRAMMATIC_RISK_ROWS, onRiskTypeSelect }),
    [onRiskTypeSelect]
  );

  return (
    <AnalyticsWidgetCard>
      <WidgetHeader>
        <WidgetTitleRow>
          <WidgetTitle>Programmatic risks by type</WidgetTitle>
          <UdsDropdown
            idKey="key"
            valueKey="label"
            options={RISK_CLIENT_OPTIONS}
            selected={selectedClientOption}
            onChange={(option) => onClientChange(option.key)}
            dropdownButtonStyle={{
              minWidth: 0,
              height: 36,
              borderColor: "#e2e8f0",
              borderRadius: 4,
              color: "#3d4759",
              fontSize: 14,
              lineHeight: "20px",
            }}
          />
        </WidgetTitleRow>
      </WidgetHeader>
      <WidgetSubtitle>
        A detailed overview of high-risk recommendations across programmatic risk categories
      </WidgetSubtitle>
      <RiskChartHolder>
        <Chart options={chartOptions} />
      </RiskChartHolder>
      <RiskAxisStrip $gutter={RISK_CHART_LEFT_GUTTER}>
        {RISK_AXIS_TICKS.map((tick) => (
          <RiskAxisTick key={tick}>{tick}</RiskAxisTick>
        ))}
      </RiskAxisStrip>
      <Legend>
        <LegendItem>
          <LegendDot $color={CHART_01} />
          Other risks
        </LegendItem>
        <LegendItem>
          <LegendDot $color={CHART_04} />
          High risks
        </LegendItem>
      </Legend>
    </AnalyticsWidgetCard>
  );
};

const ProgrammaticIntelligenceView = ({
  localFilters = {},
  selectedDate = null,
  dateRange = null,
  handleFilterChange = () => {},
  onDateChange = () => {},
  selectedPersonaType = "ta_lead",
  suggestions = {},
}) => {
  const [sortConfig, setSortConfig] = useState({ column: null, order: "asc", dataType: null });
  const [sortedCampaigns, setSortedCampaigns] = useState(ACTIVE_CAMPAIGNS);
  const [sortedSources, setSortedSources] = useState(SOURCE_EFFECTIVENESS_ROWS);
  const [sourcePerformanceBy, setSourcePerformanceBy] = useState(SOURCE_DIMENSIONS[0].key);
  const [sourcePerformanceSearch, setSourcePerformanceSearch] = useState("");
  const [riskClient, setRiskClient] = useState(RISK_CLIENT_OPTIONS[0].key);
  const [, setSelectedRiskType] = useState(null);

  const handleSort = (column, dataType = "campaigns") => {
    let newOrder = "asc";
    if (
      sortConfig.column === column &&
      sortConfig.dataType === dataType &&
      sortConfig.order === "asc"
    ) {
      newOrder = "desc";
    }
    setSortConfig({ column, order: newOrder, dataType });

    const data = dataType === "campaigns" ? ACTIVE_CAMPAIGNS : SOURCE_EFFECTIVENESS_ROWS;
    const sorted = [...data].sort((a, b) => {
      const aVal = a[column];
      const bVal = b[column];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return newOrder === "asc" ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal || "").toLowerCase();
      const bStr = String(bVal || "").toLowerCase();
      return newOrder === "asc" ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
    });

    if (dataType === "campaigns") {
      setSortedCampaigns(sorted);
    } else {
      setSortedSources(sorted);
    }
  };

  const SortIconComponent = ({ columnName, dataType }) => {
    const isSorted = sortConfig.column === columnName && sortConfig.dataType === dataType;
    return (
      <SortIcon style={{ opacity: isSorted ? 1 : 0.7 }}>
        <ArrowUpDown size={14} strokeWidth={1.75} />
      </SortIcon>
    );
  };

  const filterSections = useMemo(
    () => getFilterSections({ persona: selectedPersonaType, tab: "programmatic-intelligence" }),
    [selectedPersonaType]
  );

  const fillabilityChartOptions = useMemo(() => {
    return {
      chart: {
        type: "line",
        height: 207,
        backgroundColor: "transparent",
        margin: [8, 16, 28, 76],
        spacing: [0, 0, 0, 0],
      },
      title: null,
      xAxis: {
        categories: FILLABILITY_TREND_DATA.map((d) => d.date),
        lineColor: "#A0AEC0",
        tickLength: 0,
        gridLineWidth: 0,
        labels: {
          y: 18,
          style: {
            color: "#718096",
            fontSize: "12px",
            fontFamily: "SF Pro Text",
          },
        },
      },
      yAxis: {
        min: 0,
        max: 80,
        tickPositions: [0, 50, 58, 60, 80],
        startOnTick: false,
        endOnTick: false,
        title: {
          text: "No. of orders",
          margin: 28,
          x: -8,
          style: {
            color: "#718096",
            fontSize: "12px",
            fontFamily: "SF Pro Text",
          },
        },
        labels: {
          x: -6,
          formatter: function () {
            return this.value === 0 ? "0" : `${this.value}%`;
          },
          style: {
            color: "#718096",
            fontSize: "12px",
            fontFamily: "SF Pro Text",
          },
        },
        gridLineColor: "#EDF2F7",
        gridLineWidth: 1,
      },
      legend: {
        enabled: false,
      },
      plotOptions: {
        series: {
          animation: false,
          marker: {
            enabled: false,
            states: {
              hover: {
                enabled: true,
                radius: 4,
                fillColor: "#303F9F",
                lineColor: "#ffffff",
                lineWidth: 2,
              },
            },
          },
          states: {
            hover: {
              halo: {
                size: 6,
                attributes: {
                  fill: "#303F9F",
                  opacity: 0.12,
                },
              },
            },
          },
        },
      },
      series: [
        {
          name: "Fillability",
          data: FILLABILITY_TREND_DATA.map((d) => d.value),
          color: "#303F9F",
          lineWidth: 1.25,
        },
      ],
      credits: {
        enabled: false,
      },
      tooltip: {
        useHTML: true,
        outside: true,
        backgroundColor: "#ffffff",
        borderColor: "#E2E8F0",
        borderRadius: 8,
        borderWidth: 1,
        shadow: false,
        formatter: function () {
          return `
            <div style="font-family:'SF Pro Text',sans-serif;font-size:12px;color:#1A202C;padding:6px 10px;">
              <div style="color:#718096;margin-bottom:4px;">${this.x}</div>
              <div style="display:flex;align-items:center;gap:6px;font-weight:600;">
                <span style="width:8px;height:8px;border-radius:50%;background:#303F9F;display:inline-block;"></span>
                <span>Fillability: ${this.y}%</span>
              </div>
            </div>`;
        },
      },
    };
  }, []);

  return (
    <AnalyticsContainer>
      <ContentContainer>
        {/* Date and Add Filters Row — same as Orders tab */}
        <FiltersWrapper>
          <FilterRow>
            {filterSections?.length ? (
              <>
                <AddFiltersButton
                  sections={filterSections}
                  value={localFilters || {}}
                  suggestions={suggestions}
                  onFilterChange={handleFilterChange}
                />
                <LocalFilterChips
                  sections={filterSections}
                  value={localFilters || {}}
                  suggestions={suggestions}
                  onFilterChange={handleFilterChange}
                />
              </>
            ) : null}
          </FilterRow>
          <Datepicker
            selected={selectedDate}
            className="Predictive__Datepicker"
            showLatestOption={true}
            minDate={parseDateToCurrentTimezone(dateRange?.[0])}
            maxDate={parseDateToCurrentTimezone(dateRange?.[1])}
            onChange={onDateChange}
          />
        </FiltersWrapper>

        {/* KPI Cards Row — using exact styling from Orders KpiTrendCard */}
        <Row>
          {KPI_CARDS.map((card) => (
            <KpiTrendCard
              key={card.title}
              data={card.data}
              title={card.title}
              icon={card.icon}
              iconColor={card.iconColor}
              valueKey={card.valueKey}
              dateKey="Event Date"
              prevCurrentKey="Prev Current"
              overallKey={card.overallKey}
              format={card.format}
              unit={card.unit}
              aggregation="latest"
              diffType={card.diffType}
            />
          ))}
        </Row>

        <SourceEffectivenessWidget
          dimension={sourcePerformanceBy}
          onDimensionChange={setSourcePerformanceBy}
          search={sourcePerformanceSearch}
          onSearchChange={setSourcePerformanceSearch}
        />

        <ProgrammaticRisksWidget
          selectedClient={riskClient}
          onClientChange={setRiskClient}
          onRiskTypeSelect={setSelectedRiskType}
        />

        {/* Fillability Trend Chart */}
        <SectionCard>
          <SectionTitle>Fillability/spend Trend</SectionTitle>
          <ChartContainer>
            <Chart options={fillabilityChartOptions} />
          </ChartContainer>
        </SectionCard>

        {/* Compare Sources By + Hiring Funnel (moved from Orders) */}
        <Row>
          <div style={{ width: "100%" }}>
            <SourceAndFunnelWidget
              dataSource={SOURCE_AND_FUNNEL_SOURCE_DATA}
              dataFunnel={SOURCE_AND_FUNNEL_FUNNEL_DATA}
              configSource={SOURCE_AND_FUNNEL_SOURCE_CONFIG}
              configFunnel={SOURCE_AND_FUNNEL_FUNNEL_CONFIG}
              filters={{ source: "" }}
              onFilterChange={() => {}}
            />
          </div>
        </Row>

        {/* Active Campaigns Table */}
        <SectionCard>
          <SectionTitle>Active campaigns</SectionTitle>
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <TableHeaderCell
                    style={{ width: "236px" }}
                    onClick={() => handleSort("name", "campaigns")}
                  >
                    Campaign Name
                    <SortIconComponent columnName="name" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "187px" }}
                    onClick={() => handleSort("sources", "campaigns")}
                  >
                    Sources
                    <SortIconComponent columnName="sources" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "163px" }}
                    onClick={() => handleSort("budgetProgress", "campaigns")}
                  >
                    Budget Progress
                    <SortIconComponent columnName="budgetProgress" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "72px" }}
                    onClick={() => handleSort("spend", "campaigns")}
                  >
                    Spend
                    <SortIconComponent columnName="spend" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "123px" }}
                    onClick={() => handleSort("goal", "campaigns")}
                  >
                    Goal
                    <SortIconComponent columnName="goal" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "72px" }}
                    onClick={() => handleSort("applies", "campaigns")}
                  >
                    Applies
                    <SortIconComponent columnName="applies" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "72px" }}
                    onClick={() => handleSort("cpa", "campaigns")}
                  >
                    CPA
                    <SortIconComponent columnName="cpa" dataType="campaigns" />
                  </TableHeaderCell>
                  <TableHeaderCell
                    style={{ width: "72px" }}
                    onClick={() => handleSort("fillRate", "campaigns")}
                  >
                    Fill Rate
                    <SortIconComponent columnName="fillRate" dataType="campaigns" />
                  </TableHeaderCell>
                </tr>
              </thead>
              <tbody>
                {sortedCampaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td style={{ width: "236px" }}>
                      <div style={{ fontWeight: 500, color: "#1a202c" }}>{campaign.name}</div>
                      <div style={{ fontSize: "12px", color: "#718096", marginTop: "4px" }}>
                        {campaign.jobId}
                      </div>
                    </td>
                    <td style={{ width: "187px" }}>{campaign.sources}</td>
                    <td style={{ width: "163px" }}>
                      <div style={{ fontSize: "13px", marginBottom: "4px" }}>
                        {campaign.budgetProgress}%
                      </div>
                      <ProgressBar>
                        <div style={{ width: `${campaign.budgetProgress}%` }} />
                      </ProgressBar>
                    </td>
                    <td style={{ width: "72px" }}>{campaign.spend}</td>
                    <td style={{ width: "123px" }}>{campaign.goal}</td>
                    <td style={{ width: "72px" }}>{campaign.applies}</td>
                    <td style={{ width: "72px" }}>{campaign.cpa}</td>
                    <td style={{ width: "72px" }}>{campaign.fillRate}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        </SectionCard>
      </ContentContainer>
    </AnalyticsContainer>
  );
};

export default ProgrammaticIntelligenceView;
