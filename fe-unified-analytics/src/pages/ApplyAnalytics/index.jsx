// Apply Analytics Page
// Figma: https://www.figma.com/design/YsTX77shB9S2y1iRz9dIrf/Apply-Analytics?node-id=401-8321&t=xmSkhsWZYE7tecoC-4
import React, { useCallback, useState } from "react";
import {
  PageContainer,
  TopHeader,
  TopHeaderLeft,
  TopHeaderLogo,
  TopHeaderTitle,
  TopHeaderBreadcrumb,
  TopHeaderRight,
  TopHeaderNotification,
  TopHeaderProfile,
  TopHeaderProfileCircle,
  TopHeaderProfileName,
  LeftNav,
  LeftNavList,
  LeftNavItem,
  MainContent,
  Breadcrumb,
  Section,
  Footer,
  HeaderFiltersRow,
  HeaderLeft,
  HeaderTitle,
  ProBadge,
  ProBadgeIcon,
  HeaderAvatar,
  HeaderRight,
  DateFilter,
  DateFilterIcon,
  DateFilterLabel,
  DateFilterRange,
  AddFilterButton,
  AddFilterIcon,
  SummaryCardsRow,
  SummaryCard,
  SummaryCardTop,
  SummaryCardTitle,
  SummaryCardValue,
  SummaryCardTrend,
  SummaryCardTrendIcon,
  SummaryCardGraph,
  BreakdownChartCard,
  BreakdownChartHeader,
  BreakdownChartTitle,
  BreakdownChartControls,
  BreakdownDropdown,
  BreakdownToggle,
  BreakdownToggleSwitch,
  BreakdownToggleCircle,
  BreakdownToggleLabel,
  BreakdownChartArea,
  BreakdownFeedbackBox,
  BreakdownFeedbackIcon,
  PerformanceCardsRow,
  PerformanceCard,
  PerformanceCardHeader,
  PerformanceCardIcon,
  PerformanceCardTitle,
  PerformanceCardValue,
  PerformanceCardBar,
  PerformanceCardBarFill,
  PerformanceCardTrend,
  CompetitorCardsRow,
  CompetitorCard,
  CompetitorCardHeader,
  CompetitorCardLogo,
  CompetitorCardTitle,
  CompetitorCardValue,
  CompetitorCardTrend,
  LowPerformersTableCard,
  LowPerformersTable,
  LowPerformersTableHead,
  LowPerformersTableHeaderCell,
  LowPerformersTableBody,
  LowPerformersTableRow,
  LowPerformersTableCell,
  LowPerformersAvatar,
  BreakdownChartDescription,
  Header,
  HomeButtonLink,
  HomeButtomText,
  TitleContainer,
  Title,
  BetaText,
  LeftWrapper,
} from "./styles";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import styled from "styled-components";
import Icon from "../../components/common/Icon";
import PremiumFeature from "../../components/common/PremiumFeature";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import Datepicker from "../../components/common/Datepicker";
import Dropdown from "../../components/common/Dropdown";

const SF_FONT_STACK = `'San Francisco', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

// Placeholder SVGs for icons (replace with real SVGs later)
const LogoSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="6" width="4" height="12" rx="2" fill="#00B8C9" />
    <rect x="6" y="0" width="4" height="24" rx="2" fill="#E4964D" />
    <rect x="12" y="8" width="4" height="16" rx="2" fill="#5553D1" />
    <rect x="18" y="3" width="4" height="18" rx="2" fill="#BB5CA1" />
  </svg>
);

const NotificationSVG = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 18.333c1.375 0 2.5-1.125 2.5-2.5h-5c0 1.375 1.125 2.5 2.5 2.5zm6.667-5V9.167c0-3.042-1.958-5.625-5-6.292V2.5a1.667 1.667 0 10-3.334 0v.375c-3.042.667-5 3.25-5 6.292v4.166L2.5 15v.833h15V15l-1.833-1.667z"
      fill="#A0AEC0"
    />
  </svg>
);

const BarChartSVG = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="10" width="2" height="7" rx="1" fill="#495771" />
    <rect x="8" y="6" width="2" height="11" rx="1" fill="#495771" />
    <rect x="13" y="2" width="2" height="15" rx="1" fill="#495771" />
  </svg>
);

const ReportSVG = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="3" width="12" height="14" rx="2" fill="#718096" />
    <rect x="7" y="6" width="6" height="2" rx="1" fill="#fff" />
    <rect x="7" y="10" width="6" height="2" rx="1" fill="#fff" />
  </svg>
);

const MedalSVG = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="8" r="4" fill="#718096" />
    <rect x="8" y="12" width="4" height="6" rx="2" fill="#718096" />
  </svg>
);

const ProIconSVG = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="10" fill="#F2C634" />
    <path
      d="M10 5.5L11.7553 8.90983L15.5106 9.40983L12.7553 11.8402L13.5106 15.5902L10 13.5L6.48944 15.5902L7.24472 11.8402L4.48944 9.40983L8.24472 8.90983L10 5.5Z"
      fill="#F3A309"
    />
  </svg>
);

const AvatarSVG = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="20" fill="#F2C634" />
    <ellipse cx="20" cy="16" rx="7" ry="7" fill="#fff" />
    <ellipse cx="20" cy="30" rx="12" ry="6" fill="#fff" />
  </svg>
);

const CalendarSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="5" width="18" height="16" rx="4" fill="#373F50" fillOpacity="0.08" />
    <rect x="7" y="2" width="2" height="4" rx="1" fill="#373F50" />
    <rect x="15" y="2" width="2" height="4" rx="1" fill="#373F50" />
    <rect x="7" y="10" width="2" height="2" rx="1" fill="#373F50" />
    <rect x="11" y="10" width="2" height="2" rx="1" fill="#373F50" />
    <rect x="15" y="10" width="2" height="2" rx="1" fill="#373F50" />
  </svg>
);

const AddFilterSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 3V13M3 8H13"
      stroke="#283593"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrendUpSVG = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M1 5L4 2L7 5"
      stroke="#388E3C"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrendDownSVG = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M1 3L4 6L7 3"
      stroke="#D32F2F"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MiniGraphSVG = ({ color = "#388E3C" }) => (
  <svg width="100%" height="56" viewBox="0 0 174 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="174" height="56" fill={color} fillOpacity="0.12" />
    <polyline
      points="0,40 30,30 60,35 90,20 120,25 150,10 174,15"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
  </svg>
);

const DropdownArrowSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M4 6L8 10L12 6"
      stroke="#283593"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ToggleSVG = () => (
  <BreakdownToggleSwitch>
    <BreakdownToggleCircle />
  </BreakdownToggleSwitch>
);

const FeedbackIconSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="12" fill="#283593" fillOpacity="0.12" />
    <path d="M12 8V12" stroke="#283593" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="16" r="1" fill="#283593" />
  </svg>
);

const DropOffIconSVG = () => (
  <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14.6666 11.8346L8.99992 6.16797L5.66659 9.5013L1.33325 5.16797"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10.6667 11.832H14.6667V7.83203"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const MultiApplyIconSVG = () => (
  <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14 5.16536H12C11.6464 5.16536 11.3073 5.02489 11.0572 4.77484C10.8072 4.52479 10.6667 4.18565 10.6667 3.83203V1.83203"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M14 4.4987V8.83203C14 9.36536 13.5333 9.83203 13 9.83203H8.33331C7.79998 9.83203 7.33331 9.36536 7.33331 8.83203V2.83203C7.33331 2.2987 7.79998 1.83203 8.33331 1.83203H11.3333L14 4.4987Z"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M4.66669 5.83203V11.6987C4.66669 11.8987 4.80002 12.0987 4.93335 12.232C5.06669 12.3654 5.26669 12.4987 5.46669 12.4987H10"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M2 8.5V14.3667C2 14.5667 2.13333 14.7667 2.26667 14.9C2.4 15.0333 2.6 15.1667 2.8 15.1667H7.33333"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ReengagementIconSVG = () => (
  <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14 8.5C14 6.9087 13.3679 5.38258 12.2426 4.25736C11.1174 3.13214 9.5913 2.5 8 2.5C6.32263 2.50631 4.71265 3.16082 3.50667 4.32667L2 5.83333"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M2 2.5V5.83333H5.33333"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M2 8.5C2 10.0913 2.63214 11.6174 3.75736 12.7426C4.88258 13.8679 6.4087 14.5 8 14.5C9.67737 14.4937 11.2874 13.8392 12.4933 12.6733L14 11.1667"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10.6663 11.168H13.9996V14.5013"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ExperienceIconSVG = () => (
  <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M7.68274 1.02863C7.71196 0.969601 7.75709 0.919915 7.81304 0.885177C7.869 0.850439 7.93355 0.832031 7.99941 0.832031C8.06527 0.832031 8.12982 0.850439 8.18577 0.885177C8.24173 0.919915 8.28686 0.969601 8.31608 1.02863L9.85608 4.14796C9.95753 4.35327 10.1073 4.5309 10.2925 4.6656C10.4777 4.80029 10.6928 4.88804 10.9194 4.92129L14.3634 5.42529C14.4287 5.43475 14.49 5.46228 14.5404 5.50476C14.5908 5.54724 14.6284 5.60299 14.6488 5.6657C14.6691 5.7284 14.6716 5.79556 14.6558 5.85958C14.64 5.9236 14.6066 5.98193 14.5594 6.02796L12.0687 8.45329C11.9045 8.61336 11.7816 8.81095 11.7106 9.02905C11.6397 9.24714 11.6228 9.47922 11.6614 9.70529L12.2494 13.132C12.2609 13.1972 12.2539 13.2643 12.2291 13.3258C12.2043 13.3872 12.1627 13.4404 12.1091 13.4793C12.0555 13.5182 11.9921 13.5413 11.926 13.5459C11.8599 13.5505 11.7939 13.5364 11.7354 13.5053L8.65674 11.8866C8.45389 11.7801 8.2282 11.7245 7.99908 11.7245C7.76996 11.7245 7.54426 11.7801 7.34141 11.8866L4.26341 13.5053C4.20496 13.5362 4.13901 13.5502 4.07304 13.5455C4.00708 13.5408 3.94375 13.5177 3.89027 13.4788C3.83679 13.4399 3.7953 13.3868 3.77051 13.3254C3.74573 13.2641 3.73865 13.1971 3.75008 13.132L4.33741 9.70596C4.37621 9.47978 4.3594 9.24756 4.28843 9.02933C4.21747 8.81109 4.09448 8.6134 3.93008 8.45329L1.43941 6.02863C1.39181 5.98265 1.35807 5.92422 1.34205 5.86001C1.32603 5.7958 1.32837 5.72837 1.3488 5.66542C1.36922 5.60247 1.40692 5.54652 1.45759 5.50395C1.50827 5.46138 1.56988 5.43389 1.63541 5.42463L5.07874 4.92129C5.30558 4.88829 5.521 4.80067 5.70647 4.66595C5.89193 4.53124 6.04188 4.35347 6.14341 4.14796L7.68274 1.02863Z"
      stroke="#718096"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const UpArrowSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14.6667 4.66797L9.00004 10.3346L5.66671 7.0013L1.33337 11.3346"
      stroke="#388E3C"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10.6666 4.66797H14.6666V8.66797"
      stroke="#388E3C"
      stroke-width="1.33333"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const CompetitorLogo1SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#E3F2FD" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#1976D2" fontFamily="Arial">
      A
    </text>
  </svg>
);

const CompetitorLogo2SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FFF3E0" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#F57C00" fontFamily="Arial">
      B
    </text>
  </svg>
);

const CompetitorLogo3SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#E8F5E9" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#388E3C" fontFamily="Arial">
      C
    </text>
  </svg>
);

const CompetitorLogo4SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FCE4EC" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#D81B60" fontFamily="Arial">
      D
    </text>
  </svg>
);

const lowPerformersData = [
  { name: "Job Board A", metric: "Drop offs", value: "62%", color: "#1976D2", initial: "A" },
  { name: "Job Board B", metric: "Multi-apply", value: "12%", color: "#F57C00", initial: "B" },
  { name: "Job Board C", metric: "Re-engagement", value: "8%", color: "#388E3C", initial: "C" },
  { name: "Job Board D", metric: "Experience", value: "54", color: "#D81B60", initial: "D" },
];

// Styled components for Candidate re-engagement widget
const ReengagementContainer = styled.div`
  display: flex;
  flex-direction: column;
  /* gap: 20px; */
  width: 100%;
  justify-content: space-between;
  flex: 1;
`;
const ReengagementStatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 40px;
  border-bottom: 1px dashed #b3b8c2;
  padding-bottom: 20px;
  margin-bottom: 20px;
`;
const ReengagementStat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
`;
const ReengagementStatValue = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #252f3f;
`;
const ReengagementStatSub = styled.div`
  color: #374151;
  font-size: 14px;
  font-weight: 400;
  margin-top: 4px;
`;
const ReengagementStatPercent = styled.span`
  font-size: 18px;
  color: #252f3f;
  font-weight: 600;
  margin-left: 4px;
`;
const OpportunitiesCard = styled.div`
  background: #f3f5ff;
  border-radius: 12px;
  padding: 18px 20px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
`;
const OpportunitiesIcon = styled.div`
  margin-top: 2px;
`;
const OpportunitiesContent = styled.div`
  flex: 1;
`;
const OpportunitiesHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 2px;
`;
const OpportunitiesTitle = styled.span`
  font-weight: 500;
  color: #374151;
  font-size: 14px;
`;
const OpportunitiesValue = styled.span`
  font-weight: 600;
  color: #e65100;
  font-size: 18px;
`;
const OpportunitiesPercent = styled.span`
  font-size: 18px;
  color: #e65100;
  font-weight: 600;
  margin-left: 4px;
`;
const OpportunitiesDesc = styled.div`
  color: #6b7280;
  font-size: 14px;
  margin-top: 2px;
`;

const performanceBreakdownData = [
  {
    workflow: "Laboratory Assistants",
    applies: 1027,
    complete: { value: 789, percent: 76.83 },
    dropoff: "22.2%",
    avgTime: "3m : 24s",
    cpa: "$24.9",
  },
  {
    workflow: "Doctors",
    applies: 1563,
    complete: { value: 1123, percent: 81.6 },
    dropoff: "18.8%",
    avgTime: "5m : 12s",
    cpa: "$31.3",
  },
  {
    workflow: "Technicians",
    applies: 834,
    complete: { value: 654, percent: 70.5 },
    dropoff: "25.0%",
    avgTime: "7m : 45s",
    cpa: "$45.0",
  },
  {
    workflow: "Receptionist",
    applies: 1294,
    complete: { value: 890, percent: 75.2 },
    dropoff: "15.5%",
    avgTime: "10m : 30s",
    cpa: "$28.7",
  },
  {
    workflow: "Research Assistants",
    applies: 1721,
    complete: { value: 1234, percent: 82.1 },
    dropoff: "30.1%",
    avgTime: "12m : 15s",
    cpa: "$36.2",
  },
  {
    workflow: "Registered Nurse",
    applies: 906,
    complete: { value: 432, percent: 45 },
    dropoff: "12.3%",
    avgTime: "15m : 50s",
    cpa: "$50.5",
  },
];

const BreakdownSectionContainer = styled.section`
  background: #fff;
  border-radius: 16px;
  padding: 24px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  /* font-family: 'San Francisco, sans-serif'; */
  font-size: 16px;
  color: #3d4759;
  th {
    color: #475467;
    background: #f6f8ff;
    font-size: 14px;
    font-weight: 500;
  }
  td {
    color: #3d4759;
    font-size: 14px;
    font-weight: 400;
    background: #fff;
  }
  th,
  td {
    padding: 16px 20px;
    border: 1px solid #e2e8f0;
    text-align: left;
    /* background: #fff; */
  }
  /* th:first-child, td:first-child {
    text-align: left;
  } */
`;

// Styled component for Workflows table row with grid line
const WorkflowsTableRow = styled.tr`
  border-bottom: 1px solid #e2e8f0;
  &:last-child {
    border-bottom: none;
  }
`;

const WorkflowsCard = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
`;
const WorkflowsHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 18px;
`;
const WorkflowsTitle = styled.span`
  /* font-family: 'San Francisco, sans-serif'; */
  font-size: 16px;
  font-weight: 700;
  color: #3d4759;
  margin-right: 18px;
`;
const WorkflowsDropdown = styled.button`
  background: #fff;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  padding: 8px 20px;
  font-size: 16px;
  color: #3d4759;
  /* font-family: 'San Francisco, sans-serif'; */
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
`;
const WorkflowsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 18px;
`;
const WorkflowsTableHead = styled.thead``;
const WorkflowsTableHeaderCell = styled.th`
  text-align: left;
  padding: 10px 0;
  font-size: 13px;
  font-weight: 500;
  color: #6a7185;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  background: none;
  border: none;
`;
const WorkflowsTableBody = styled.tbody``;
const WorkflowsTableCell = styled.td`
  padding: 14px 0;
  font-size: 14px;
  color: #3d4759;
  font-weight: 400;
  vertical-align: middle;
`;
const TrendCell = styled(WorkflowsTableCell)`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${(props) => (props.positive ? "#4FAD53" : "#D32F2F")};
  font-weight: 500;
`;
const HelperCard = styled.div`
  margin-top: 18px;
  background: #e4e8ff6e;
  border: 1.5px solid #b9a9f7;
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
`;

const workflowsData = [
  { form: "Laboratory Assistants", avg: "3:04 min", trend: -0.4 },
  { form: "Doctors", avg: "4:01 min", trend: 1.2 },
  { form: "Technicians", avg: "1:26 min", trend: -1.7 },
  { form: "Receptionist", avg: "2:02 min", trend: 3.0 },
  { form: "Research Assistants", avg: "1:00 min", trend: -4.1 },
  { form: "Registered Nurse", avg: "3:43 min", trend: -2.4 },
];

function TrendIcon({ value }) {
  return value < 0 ? (
    <svg width="16" height="16" style={{ color: "#4FAD53" }}>
      <path
        d="M4 10l4-4 4 4"
        stroke="#4FAD53"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg width="16" height="16" style={{ color: "#D32F2F" }}>
      <path
        d="M4 6l4 4 4-4"
        stroke="#D32F2F"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BreakdownSection() {
  return (
    <Section style={{ background: "none" }}>
      <BreakdownSectionContainer>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
          <span
            style={{
              fontFamily: "San Francisco, sans-serif",
              fontSize: 16,
              fontWeight: 600,
              color: "#3D4759",
              marginRight: 18,
            }}
          >
            Performance breakdown by
          </span>
          <WorkflowsDropdown style={{ marginRight: 8 }}>
            Workflows
            <svg width="16" height="16" fill="none">
              <path
                d="M4 6l4 4 4-4"
                stroke="#283593"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </WorkflowsDropdown>
        </div>
        <StyledTable>
          <thead>
            <tr>
              <th>Workflow</th>
              <th>Applies</th>
              <th>Complete</th>
              <th>Drop off</th>
              <th>Avg. time</th>
              <th>CPA</th>
            </tr>
          </thead>
          <tbody>
            {performanceBreakdownData.map((row) => (
              <WorkflowsTableRow key={row.workflow}>
                <td>{row.workflow}</td>
                <td>{row.applies}</td>
                <td>
                  {row.complete.value}{" "}
                  <span style={{ color: "#6A7185", fontWeight: 400, fontSize: 14 }}>
                    ({row.complete.percent}%)
                  </span>
                </td>
                <td>{row.dropoff}</td>
                <td>{row.avgTime}</td>
                <td>{row.cpa}</td>
              </WorkflowsTableRow>
            ))}
          </tbody>
        </StyledTable>
        <HelperCard style={{ marginTop: 18 }}>
          <svg width="24" height="24" fill="none">
            <circle cx="12" cy="12" r="12" fill="#E3E0FF" />
            <path
              d="M12 7l1.09 4.26L17 12.27l-3 2.87.82 3.88L12 17.77l-2.82 2.25L10 15.14l-3-2.87 3.91-1.01L12 7z"
              fill="#8B5CF6"
            />
          </svg>
          Workflows with higher drop-off rates may need shorter forms or clearer instructions to
          improve completion rates.
        </HelperCard>
      </BreakdownSectionContainer>
    </Section>
  );
}

const ApplyAnalytics = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [optimised, setOptimised] = useState(false);
  const [dropdownState, setDropdownState] = useState({
    a: {
      key: "Drop off rate",
      display: "Drop off rate",
    },
    b: {
      key: "Device",
      display: "Device",
    },
    c: {
      key: "Applies",
      display: "Applies",
    },
    d: {
      key: "Applications",
      display: "Applications",
    },
    e: {
      key: "Application to qualified application ratio",
      display: "Application to qualified application ratio",
    },
    f: {
      key: "Workflows",
      display: "Workflows",
    },
  });
  // Example data for the column chart
  const defaultData = [180, 320, 260, 380, 300, 220, 340];
  const optimisedData = [220, 360, 300, 400, 340, 260, 380];

  const [showOptimised, setShowOptimised] = useState(false);

  const defaultDropoffData = [22, 31, 45, 12, 16, 14, 11, 29, 4];
  const optimisedDropoffData = [12, 18, 25, 8, 10, 7, 6, 15, 2];
  const defaultSummary = { value: "43%", trendText: "-2.8% from last month", color: "#4FAD53" };
  const optimisedSummary = { value: "28%", trendText: "-15% with optimisation", color: "#4FAD53" };

  const handleNavigateToHome = useCallback(() => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  }, [navigate, searchParams]);

  return (
    <PageContainer>
      <MainContent>
        <Header>
          <LeftWrapper>
            <HomeButtonLink>
              <Icon
                name="arrow-circle-left"
                onClick={handleNavigateToHome}
                style={{ cursor: "pointer" }}
              />{" "}
              <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
            </HomeButtonLink>
            <TitleContainer>
              <Title>Apply Analytics</Title>
              <PremiumFeature />
            </TitleContainer>
          </LeftWrapper>

          <Datepicker
          // selected={selectedDate}
          // onChange={onDateChange}
          // disabled={filtersDisabled}
          />
        </Header>

        {/* Summary Cards (node: 401:8338) */}
        <Section style={{ background: "none" }}>
          <SummaryCardsRow>
            {/* Card 1: Total applies */}
            <SummaryCard>
              <SummaryCardTop>
                <div>
                  <SummaryCardTitle>Total applies</SummaryCardTitle>
                  <SummaryCardValue>7345</SummaryCardValue>
                </div>
                {/* Optionally, an icon or badge here */}
              </SummaryCardTop>
              <SummaryCardTrend>
                {/* <SummaryCardTrendIcon><TrendUpSVG /></SummaryCardTrendIcon> */}
                <Icon name="greenUp" />
                12.30% from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "area",
                      backgroundColor: "transparent",
                      height: 56,
                      margin: [0, 0, 0, 0],
                    },
                    title: { text: null },
                    xAxis: { visible: false },
                    yAxis: { visible: false },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    tooltip: { enabled: false },
                    plotOptions: {
                      area: {
                        color: "#388E3C",
                        lineWidth: 2,
                        marker: { enabled: false },
                        fillOpacity: 0.1,
                      },
                    },
                    series: [{ data: [10, 12, 14, 13, 15, 17, 16], color: "#388E3C" }],
                  }}
                />
              </SummaryCardGraph>
            </SummaryCard>
            {/* Card 2: Time to apply */}
            <SummaryCard>
              <SummaryCardTop>
                <div>
                  <SummaryCardTitle>Time to apply</SummaryCardTitle>
                  <SummaryCardValue>6:04 min</SummaryCardValue>
                </div>
              </SummaryCardTop>
              <SummaryCardTrend>
                {/* <SummaryCardTrendIcon><TrendDownSVG /></SummaryCardTrendIcon> */}
                <Icon name="greenDown" />1 min from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "area",
                      backgroundColor: "transparent",
                      height: 56,
                      margin: [0, 0, 0, 0],
                    },
                    title: { text: null },
                    xAxis: { visible: false },
                    yAxis: { visible: false },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    tooltip: { enabled: false },
                    plotOptions: {
                      area: {
                        color: "#388E3C",
                        lineWidth: 2,
                        marker: { enabled: false },
                        fillOpacity: 0.1,
                      },
                    },
                    series: [{ data: [10, 12, 14, 13, 15, 17, 16], color: "#388E3C" }],
                  }}
                />
              </SummaryCardGraph>
            </SummaryCard>
            {/* Card 3: Apply start to complete */}
            <SummaryCard>
              <SummaryCardTop>
                <div>
                  <SummaryCardTitle>Apply start to complete</SummaryCardTitle>
                  <SummaryCardValue>58.7%</SummaryCardValue>
                </div>
              </SummaryCardTop>
              <SummaryCardTrend>
                {/* <SummaryCardTrendIcon><TrendUpSVG /></SummaryCardTrendIcon> */}
                <Icon name="greenUp" />
                5% from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "area",
                      backgroundColor: "transparent",
                      height: 56,
                      margin: [0, 0, 0, 0],
                    },
                    title: { text: null },
                    xAxis: { visible: false },
                    yAxis: { visible: false },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    tooltip: { enabled: false },
                    plotOptions: {
                      area: {
                        color: "#388E3C",
                        lineWidth: 2,
                        marker: { enabled: false },
                        fillOpacity: 0.1,
                      },
                    },
                    series: [{ data: [10, 12, 14, 13, 15, 17, 16], color: "#388E3C" }],
                  }}
                />
              </SummaryCardGraph>
            </SummaryCard>
            {/* Card 4: Candidate experience rating */}
            <SummaryCard>
              <SummaryCardTop>
                <div>
                  <SummaryCardTitle>Candidate experience rating</SummaryCardTitle>
                  <SummaryCardValue>78/100</SummaryCardValue>
                </div>
              </SummaryCardTop>
              <SummaryCardTrend>
                {/* <SummaryCardTrendIcon><TrendUpSVG /></SummaryCardTrendIcon> */}
                <Icon name="greenUp" />7 from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "area",
                      backgroundColor: "transparent",
                      height: 56,
                      margin: [0, 0, 0, 0],
                    },
                    title: { text: null },
                    xAxis: { visible: false },
                    yAxis: { visible: false },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    tooltip: { enabled: false },
                    plotOptions: {
                      area: {
                        color: "#388E3C",
                        lineWidth: 2,
                        marker: { enabled: false },
                        fillOpacity: 0.1,
                      },
                    },
                    series: [{ data: [10, 12, 14, 13, 15, 17, 16], color: "#388E3C" }],
                  }}
                />
              </SummaryCardGraph>
            </SummaryCard>
            {/* Card 5: Cost per application */}
            <SummaryCard>
              <SummaryCardTop>
                <div>
                  <SummaryCardTitle>Cost per application</SummaryCardTitle>
                  <SummaryCardValue>$55</SummaryCardValue>
                </div>
              </SummaryCardTop>
              <SummaryCardTrend>
                {/* <SummaryCardTrendIcon><TrendDownSVG /></SummaryCardTrendIcon> */}
                <Icon name="redDown" />
                $2 lower than last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "area",
                      backgroundColor: "transparent",
                      height: 56,
                      margin: [0, 0, 0, 0],
                    },
                    title: { text: null },
                    xAxis: { visible: false },
                    yAxis: { visible: false },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    tooltip: { enabled: false },
                    plotOptions: {
                      area: {
                        color: "#388E3C",
                        lineWidth: 2,
                        marker: { enabled: false },
                        fillOpacity: 0.1,
                      },
                    },
                    series: [{ data: [10, 12, 14, 13, 15, 17, 16], color: "#388E3C" }],
                  }}
                />
              </SummaryCardGraph>
            </SummaryCard>
          </SummaryCardsRow>
        </Section>
        {/* Application form breakdown by section */}
        <Section style={{ background: "none" }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span
                  style={{
                    fontFamily: "San Francisco, sans-serif",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#3D4759",
                  }}
                >
                  Application form breakdown by
                </span>
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={[
                    { key: "Drop off rate", display: "Drop off rate" },
                    { key: "Time to complete", display: "Time to complete" },
                  ]}
                  selected={dropdownState.a}
                  onChange={(option) => setDropdownState({ ...dropdownState, a: option })}
                  customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#6A7185", fontSize: 16, fontWeight: 500, marginRight: 8 }}>
                  Show optimised state
                </span>
                <div
                  style={{
                    width: 40,
                    height: 24,
                    borderRadius: 32,
                    background: showOptimised ? "#202A76" : "#F3F4F6",
                    display: "flex",
                    alignItems: "center",
                    position: "relative",
                    cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                  onClick={() => setShowOptimised((prev) => !prev)}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "#fff",
                      boxShadow:
                        "0px 1px 3px 0px rgba(0,0,0,0.1), 0px 1px 2px 0px rgba(0,0,0,0.06)",
                      position: "absolute",
                      left: showOptimised ? 18 : 2,
                      top: 2,
                      transition: "left 0.2s",
                    }}
                  />
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 32,
                marginBottom: 8,
                padding: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 4,
                }}
              >
                <div style={{ color: "#6A7185", fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                  Average drop off rate
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#3D4759", lineHeight: 1 }}>
                  43%
                </div>
                <div
                  style={{
                    color: "#4FAD53",
                    fontSize: 12,
                    fontWeight: 500,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Icon name="greenDown" />
                  2.8% from last month
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0, width: "100%" }}>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: { type: "column", backgroundColor: "transparent", height: 250 },
                    title: { text: null },
                    xAxis: {
                      categories: [
                        "Sign up",
                        "Contact information",
                        "Resume upload",
                        "Work experience",
                        "Educational Information",
                        "Disability & ethnicity questions",
                        "Compensation questions",
                        "Job related questions",
                        "Review details",
                      ],
                      labels: {
                        style: {
                          color: "#6A7185",
                          fontSize: 15,
                          fontFamily: "San Francisco, sans-serif",
                          fontWeight: 400,
                        },
                        autoRotation: false,
                      },
                      lineColor: "#E2E8F0",
                      lineWidth: 1,
                    },
                    yAxis: {
                      min: 0,
                      max: 50,
                      tickInterval: 10,
                      title: {
                        text: "Drop off rate",
                        style: {
                          color: "#6A7185",
                          fontSize: 15,
                          fontFamily: "San Francisco, sans-serif",
                          fontWeight: 500,
                        },
                      },
                      labels: { style: { color: "#6A7185", fontSize: 15 } },
                      gridLineColor: "#F4F5FB",
                    },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    plotOptions: {
                      column: {
                        borderRadius: 6,
                        pointPadding: 0.4,
                        groupPadding: 0.05,
                        color: "#7681E8",
                        borderWidth: 0,
                        states: { hover: { color: "#7681E8" } },
                      },
                    },
                    series: [
                      {
                        data: showOptimised ? optimisedDropoffData : defaultDropoffData,
                        color: "#7681E8",
                      },
                    ],
                  }}
                />
              </div>
            </div>
            <div
              style={{
                marginTop: 24,
                background: "#E4E8FF6E",
                border: "1.5px solid #B9A9F7",
                borderRadius: 8,
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "#6B7280",
                fontSize: 14,
                fontWeight: 500,
                fontFamily: "San Francisco, sans-serif",
              }}
            >
              <Icon name="ai" />
              <span>
                High drop-off at Resume Upload (46%), consider allowing candidates to skip or
                auto-fill details to improve completion rates.
              </span>
            </div>
          </div>
        </Section>
        {/* Performance Cards (node: 401:8411) */}
        <Section style={{ background: "none" }}>
          <PerformanceCardsRow>
            {/* Card 1: Drop offs */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon>
                  <DropOffIconSVG />
                </PerformanceCardIcon>
                <PerformanceCardTitle>Drop offs</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* You (current) */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>Your drop offs</span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>43%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10, marginBottom: 8 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "43%",
                        background: "#6E78D9",
                        height: 8,
                        top: 0,
                        zIndex: 2,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
                {/* Optimised */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>Optimised drop offs</span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>28%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "28%",
                        background: "#85CB8B",
                        height: 8,
                        top: 0,
                        zIndex: 1,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
              </div>
              <PerformanceCardTrend style={{ textAlign: "right", width: "100%", color: "#388E3C" }}>
                <UpArrowSVG /> 119%&nbsp;&nbsp;lower with optimisation
              </PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 2: Multi-apply */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon>
                  <MultiApplyIconSVG />
                </PerformanceCardIcon>
                <PerformanceCardTitle>Multi-apply</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* You (current) */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>
                      Your multi-apply percentage
                    </span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>21.7%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10, marginBottom: 8 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "21%",
                        background: "#6E78D9",
                        height: 8,
                        top: 0,
                        zIndex: 2,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
                {/* Optimised */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>
                      Optimised multi-apply percentage
                    </span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>66%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "66%",
                        background: "#85CB8B",
                        height: 8,
                        top: 0,
                        zIndex: 1,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
              </div>
              <PerformanceCardTrend style={{ textAlign: "right", width: "100%", color: "#388E3C" }}>
                <UpArrowSVG />1 44.3% higher with optimisation
              </PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 3: Candidate re-engagement */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon>
                  <ReengagementIconSVG />
                </PerformanceCardIcon>
                <PerformanceCardTitle>Candidate re-engagement</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* You (current) */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>
                      Your candidate re-engagement
                    </span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>26.6%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10, marginBottom: 8 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "26%",
                        background: "#6E78D9",
                        height: 8,
                        top: 0,
                        zIndex: 2,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
                {/* Optimised */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>
                      Optimised candidate re-engagement
                    </span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>68%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "68%",
                        background: "#85CB8B",
                        height: 8,
                        top: 0,
                        zIndex: 1,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
              </div>
              <PerformanceCardTrend style={{ textAlign: "right", width: "100%", color: "#388E3C" }}>
                <UpArrowSVG />
                141.4% higher with optimisation
              </PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 4: Candidate experience rating */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon>
                  <ExperienceIconSVG />
                </PerformanceCardIcon>
                <PerformanceCardTitle>Candidate experience rating</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* You (current) */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>
                      Your candidate experience rating
                    </span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>78</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10, marginBottom: 8 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "78%",
                        background: "#6E78D9",
                        height: 8,
                        top: 0,
                        zIndex: 2,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
                {/* Optimised */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151", fontSize: 12 }}>
                      Optimised candidate experience rating
                    </span>
                    <span style={{ color: "#1A202C", fontSize: 14, fontWeight: 600 }}>68%</span>
                  </div>
                  <PerformanceCardBar style={{ position: "relative", height: 10 }}>
                    <PerformanceCardBarFill
                      style={{
                        width: "68%",
                        background: "#85CB8B",
                        height: 8,
                        top: 0,
                        zIndex: 1,
                        position: "absolute",
                      }}
                    />
                  </PerformanceCardBar>
                </div>
              </div>
              <PerformanceCardTrend style={{ textAlign: "right", width: "100%", color: "#388E3C" }}>
                <UpArrowSVG />
                10% higher with optimisation
              </PerformanceCardTrend>
            </PerformanceCard>
          </PerformanceCardsRow>
        </Section>
        {/* Dual Charts Section */}
        <Section style={{ background: "none" }}>
          <div style={{ display: "flex", gap: 24, width: "100%" }}>
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 1px 2px rgba(16,24,40,0.08)",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", marginBottom: 16, gap: 8 }}>
                <span
                  style={{
                    fontFamily: "San Francisco, sans-serif",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#3D4759",
                    marginRight: 16,
                  }}
                >
                  Breakdown by
                </span>
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={[
                    { key: "Device", display: "Device" },
                    { key: "Channel", display: "Channel" },
                  ]}
                  selected={dropdownState.b}
                  onChange={(option) => setDropdownState({ ...dropdownState, b: option })}
                  customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                />
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={[
                    { key: "Applies", display: "Applies" },
                    {
                      key: "Apply start to complete ratio",
                      display: "Apply start to complete ratio",
                    },
                    { key: "Average time to apply", display: "Average time to apply" },
                  ]}
                  selected={dropdownState.c}
                  onChange={(option) => setDropdownState({ ...dropdownState, c: option })}
                  customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                />
              </div>
              <HighchartsReact
                highcharts={Highcharts}
                options={{
                  chart: {
                    type: "area",
                    backgroundColor: "transparent",
                    height: 340,
                    style: { fontFamily: "San Francisco, sans-serif" },
                  },
                  title: { text: null },
                  xAxis: {
                    title: {
                      text: "Time to apply (minutes)",
                      style: {
                        color: "#6A7185",
                        fontSize: 13,
                        fontFamily: "San Francisco, sans-serif",
                        fontWeight: 500,
                      },
                    },
                    categories: [2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36],
                    labels: { style: { color: "#6A7185", fontSize: 12 } },
                    plotLines: [
                      {
                        color: "#6A7185",
                        dashStyle: "Dash",
                        value: 2,
                        width: 2,
                        zIndex: 5,
                        label: {
                          text: "Median time to apply: 6 mins",
                          align: "left",
                          // verticalAlign: 'top',
                          rotation: 0,
                          // y: -10,
                          x: 10,
                          style: {
                            color: "#303F9F",
                            fontWeight: 500,
                            fontSize: 13,
                            fontFamily: "San Francisco, sans-serif",
                          },
                        },
                      },
                    ],
                    gridLineColor: "#F4F5FB",
                    lineColor: "#E2E8F0",
                    lineWidth: 1,
                  },
                  yAxis: {
                    min: 0,
                    // tickInterval: 1000,
                    title: {
                      text: "Candidates",
                      style: {
                        color: "#6A7185",
                        fontSize: 15,
                        fontFamily: "San Francisco, sans-serif",
                        fontWeight: 500,
                      },
                    },
                    labels: { style: { color: "#6A7185", fontSize: 15 } },
                    gridLineColor: "#F4F5FB",
                  },
                  legend: {
                    enabled: true,
                    align: "center",
                    verticalAlign: "bottom",
                    layout: "horizontal",
                    itemStyle: {
                      color: "#3D4759",
                      fontWeight: 500,
                      fontFamily: "San Francisco, sans-serif",
                      fontSize: 13,
                    },
                    symbolHeight: 12,
                    symbolWidth: 12,
                    symbolRadius: 6,
                  },
                  credits: { enabled: false },
                  tooltip: { enabled: false },
                  plotOptions: {
                    area: {
                      stacking: "normal",
                      lineWidth: 2,
                      marker: { enabled: false },
                      fillOpacity: 0.5,
                    },
                  },
                  series: [
                    {
                      name: "Desktop",
                      data: [0, 3000, 1000, 200, 50, 20, 10, 5, 2, 1, 0],
                      color: "#3B44E3",
                      fillColor: "#525DC2",
                    },
                    {
                      name: "Mobile - Android",
                      data: [0, 1000, 800, 300, 100, 40, 20, 10, 5, 2, 0],
                      color: "#3BC6B7",
                      fillColor: "#59CEE0",
                    },
                    {
                      name: "Mobile - IOS",
                      data: [0, 800, 600, 200, 80, 30, 15, 8, 3, 1, 0],
                      color: "#F2D16D",
                      fillColor: "#FFC296",
                    },
                  ],
                }}
              />
            </div>
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 1px 2px rgba(16,24,40,0.08)",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  fontFamily: "San Francisco, sans-serif",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#3D4759",
                  marginBottom: 16,
                }}
              >
                Comparison by source
              </div>
              <HighchartsReact
                highcharts={Highcharts}
                options={{
                  chart: { backgroundColor: "transparent", height: 340 },
                  title: { text: null },
                  xAxis: {
                    categories: [
                      "Indeed",
                      "LinkedIn",
                      "Google SEO",
                      "QR Code",
                      "Career site",
                      "Others",
                    ],
                    labels: { style: { color: "#6A7185", fontSize: 12 } },
                    lineColor: "#929AAF",
                    lineWidth: 2,
                  },
                  yAxis: [
                    {
                      min: 0,
                      title: {
                        text: "Conversion",
                        enabled: true,
                        style: {
                          color: "#6A7185",
                          fontSize: 13,
                          fontFamily: "San Francisco, sans-serif",
                          fontWeight: 500,
                        },
                      },
                      labels: {
                        style: { color: "#6A7185", fontSize: 12 },
                        formatter: function () {
                          return this.value.toFixed(0) + "%";
                        },
                      },
                    },
                    {
                      min: 0,
                      title: {
                        text: "CPA",
                        style: {
                          color: "#6A7185",
                          fontSize: 13,
                          fontFamily: "San Francisco, sans-serif",
                          fontWeight: 500,
                        },
                      },
                      labels: {
                        style: { color: "#6A7185", fontSize: 12 },
                        formatter: function () {
                          return "$" + this.value;
                        },
                      },
                      opposite: true,
                    },
                  ],
                  legend: {
                    enabled: true,
                    align: "center",
                    verticalAlign: "bottom",
                    layout: "horizontal",
                    itemStyle: {
                      color: "#3D4759",
                      fontWeight: 500,
                      fontFamily: "San Francisco, sans-serif",
                      fontSize: 13,
                    },
                    symbolHeight: 12,
                    symbolWidth: 24,
                    symbolRadius: 6,
                    y: 16,
                  },
                  credits: { enabled: false },
                  plotOptions: {
                    column: {
                      pointWidth: 32,
                      borderRadius: 6,
                      color: "#6E78D9",
                      borderWidth: 0,
                    },
                    spline: {
                      color: "#649EF5",
                      lineWidth: 3,
                      marker: { enabled: false },
                    },
                  },
                  series: [
                    {
                      name: "Conversion",
                      type: "column",
                      data: [21, 38, 25, 35, 35, 12],
                      color: "#6E78D9",
                      yAxis: 0,
                    },
                    {
                      name: "CPA",
                      type: "spline",
                      data: [0.75, 0.11, 0.9, 0.13, 0.8, 0.4],
                      color: "#649EF5",
                      yAxis: 1,
                    },
                  ],
                }}
              />
            </div>
          </div>
        </Section>
        {/* Workflows and second widget section */}
        <Section style={{ background: "none" }}>
          <div style={{ display: "flex", gap: 24, width: "100%" }}>
            {/* Workflows widget */}
            <div style={{ flex: 1 }}>
              <WorkflowsCard>
                <WorkflowsHeader>
                  <WorkflowsTitle>Workflows</WorkflowsTitle>
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={[
                      { key: "Applications", display: "Applications" },
                      { key: "Apply start to complete", display: "Apply start to complete" },
                      { key: "Drop offs", display: "Drop offs" },
                      { key: "Average time to apply", display: "Average time to apply" },
                    ]}
                    selected={dropdownState.d}
                    onChange={(option) => setDropdownState({ ...dropdownState, d: option })}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                </WorkflowsHeader>
                <WorkflowsTable>
                  <WorkflowsTableHead>
                    <tr>
                      <WorkflowsTableHeaderCell>Apply form</WorkflowsTableHeaderCell>
                      <WorkflowsTableHeaderCell>Avg time to apply</WorkflowsTableHeaderCell>
                      <WorkflowsTableHeaderCell>Trend</WorkflowsTableHeaderCell>
                    </tr>
                  </WorkflowsTableHead>
                  <WorkflowsTableBody>
                    {workflowsData.map((row) => (
                      <WorkflowsTableRow key={row.form}>
                        <WorkflowsTableCell>{row.form}</WorkflowsTableCell>
                        <WorkflowsTableCell>{row.avg}</WorkflowsTableCell>
                        <TrendCell positive={row.trend < 0}>
                          {/* <TrendIcon value={row.trend} /> */}
                          <Icon name={row.trend < 0 ? "greenDown" : "greenUp"} />
                          {Math.abs(row.trend).toFixed(1)}s
                        </TrendCell>
                      </WorkflowsTableRow>
                    ))}
                  </WorkflowsTableBody>
                </WorkflowsTable>
                <HelperCard>
                  <Icon name="ai" />
                  21.7% of candidates already apply to multiple roles. Suggesting openings for
                  receptionists can drive more applications.
                </HelperCard>
              </WorkflowsCard>
            </div>
            {/* Candidate quality widget */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 1px 2px rgba(16,24,40,0.08)",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
                <span
                  style={{
                    fontFamily: "San Francisco, sans-serif",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#3D4759",
                    marginRight: 16,
                  }}
                >
                  Candidate quality
                </span>
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={[
                    {
                      key: "Application to qualified application ratio",
                      display: "Application to qualified application ratio",
                    },
                    { key: "Application to hire ratio", display: "Application to hire ratio" },
                  ]}
                  selected={dropdownState.e}
                  onChange={(option) => setDropdownState({ ...dropdownState, e: option })}
                  customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                />
              </div>
              <div style={{ width: "100%" }}>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "line",
                      backgroundColor: "transparent",
                      spacingRight: 0,
                      marginLeft: 48,
                    },
                    title: { text: null },
                    xAxis: {
                      categories: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
                      labels: { style: { color: "#6A7185", fontSize: 12 } },
                      lineColor: "#929AAF",
                      lineWidth: 2,
                      startOnTick: true,
                      endOnTick: false,
                      tickmarkPlacement: "on",
                      min: 0,
                      // max: 3,
                      minPadding: 0,
                      maxPadding: 0,
                    },
                    yAxis: {
                      min: 0,
                      title: {
                        text: "Ratio (%)",
                        style: {
                          color: "#6A7185",
                          fontSize: 13,
                          fontFamily: "San Francisco, sans-serif",
                          fontWeight: 500,
                        },
                      },
                      labels: {
                        style: { color: "#6A7185", fontSize: 12 },
                        formatter: function () {
                          return (this.value * 100).toFixed(0) + "%";
                        },
                      },
                    },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    plotOptions: {
                      line: {
                        lineWidth: 3,
                        marker: { enabled: false },
                        color: "#303F9F",
                        animation: false,
                        states: { hover: { color: "#303F9F" } },
                      },
                      series: {
                        pointPlacement: "on",
                        groupPadding: 0,
                        pointPadding: 0,
                      },
                    },
                    series: [
                      {
                        name: "Application to qualified application ratio",
                        data: [0.4, 0.33, 0.37, 0.5, 0.58],
                        color: "#303F9F",
                      },
                    ],
                  }}
                />
              </div>
            </div>
          </div>
        </Section>
        {/* Candidate experience and Candidate re-engagement section */}
        <Section style={{ background: "none" }}>
          <div style={{ display: "flex", gap: 24, width: "100%" }}>
            {/* Candidate experience widget */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 1px 2px rgba(16,24,40,0.08)",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
              }}
            >
              <div
                style={{
                  fontFamily: "San Francisco, sans-serif",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#3D4759",
                  marginBottom: 16,
                }}
              >
                Candidate experience
              </div>
              <div style={{ width: "100%" }}>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: {
                      type: "bar",
                      backgroundColor: "transparent",
                      height: 280,
                      marginLeft: 80,
                    },
                    title: { text: null },
                    xAxis: {
                      categories: ["Positive", "Neutral", "Negative"],
                      title: { text: null },
                      labels: {
                        style: {
                          color: "#6A7185",
                          fontSize: 14,
                          fontFamily: "San Francisco, sans-serif",
                          fontWeight: 500,
                        },
                      },
                      lineColor: "#929AAF",
                      lineWidth: 2,
                    },
                    yAxis: {
                      min: 0,
                      title: { text: null },
                      labels: { style: { color: "#6A7185", fontSize: 13 } },
                      gridLineColor: "#F4F5FB",
                    },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    plotOptions: {
                      bar: {
                        borderRadius: 6,
                        pointPadding: 0.2,
                        groupPadding: 0.1,
                        // dataLabels: { enabled: true, style: { fontWeight: 600, color: '#3D4759', fontFamily: 'San Francisco, sans-serif' } },
                        pointWidth: 18,
                      },
                    },
                    series: [
                      {
                        name: "Responses",
                        data: [82, 39, 12],
                        colorByPoint: true,
                        colors: ["#4FAD53", "#FFCC80", "#EF9A9A"],
                      },
                    ],
                  }}
                />
              </div>
            </div>
            {/* Candidate re-engagement widget */}
            <div
              style={{
                flex: 1,
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 1px 2px rgba(16,24,40,0.08)",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: "San Francisco, sans-serif",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#3D4759",
                  marginBottom: 16,
                }}
              >
                Candidate re-engagement
              </div>
              <ReengagementContainer>
                <ReengagementStatsRow>
                  <ReengagementStat>
                    <ReengagementStatValue>1624</ReengagementStatValue>
                    <ReengagementStatSub>Total drop offs</ReengagementStatSub>
                  </ReengagementStat>
                  <ReengagementStat>
                    <ReengagementStatValue>
                      758<ReengagementStatPercent>(46.6%)</ReengagementStatPercent>
                    </ReengagementStatValue>
                    <ReengagementStatSub>
                      Out of 1624, returned to fill application
                    </ReengagementStatSub>
                  </ReengagementStat>
                  <ReengagementStat>
                    <ReengagementStatValue>
                      432<ReengagementStatPercent>(56.9%)</ReengagementStatPercent>
                    </ReengagementStatValue>
                    <ReengagementStatSub>
                      Out of 758, completed application after return
                    </ReengagementStatSub>
                  </ReengagementStat>
                </ReengagementStatsRow>
                <OpportunitiesCard>
                  <OpportunitiesIcon>
                    {/* <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="14" fill="#E3E0FF" />
                      <path d="M14 8L15.09 12.26L19 13.27L16 16.14L16.82 20.02L14 17.77L11.18 20.02L12 16.14L9 13.27L12.91 12.26L14 8Z" fill="#8B5CF6" />
                    </svg> */}
                    <Icon name="ai" />
                  </OpportunitiesIcon>
                  <OpportunitiesContent>
                    <OpportunitiesHeader>
                      <OpportunitiesTitle>Opportunities Missed</OpportunitiesTitle>
                      <OpportunitiesValue>
                        866<OpportunitiesPercent>(53%)</OpportunitiesPercent>
                      </OpportunitiesValue>
                    </OpportunitiesHeader>
                    <OpportunitiesDesc>
                      These candidates were not engaged. Consider proactive follow-up to reduce
                      wastage. To minimize drop-offs, send reminders and offer a "Save & Continue
                      Later" option.
                    </OpportunitiesDesc>
                  </OpportunitiesContent>
                </OpportunitiesCard>
              </ReengagementContainer>
            </div>
          </div>
        </Section>
        {/* Performance Breakdown By Section */}
        <Section style={{ background: "none" }}>
          <BreakdownSectionContainer>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
              <span
                style={{
                  fontFamily: "San Francisco, sans-serif",
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#3D4759",
                  marginRight: 18,
                }}
              >
                Performance breakdown by
              </span>
              <Dropdown
                idKey="display"
                valueKey="display"
                options={[
                  { key: "Workflows", display: "Workflows" },
                  { key: "Sources", display: "Sources" },
                  { key: "Channel", display: "Channel" },
                ]}
                selected={dropdownState.f}
                onChange={(option) => setDropdownState({ ...dropdownState, f: option })}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              />
            </div>
            <StyledTable>
              <thead>
                <tr>
                  <th>Workflow</th>
                  <th>Applies</th>
                  <th>Apply start to complete</th>
                  <th>Drop off rate</th>
                  <th>Average time to apply</th>
                  <th>CPA</th>
                </tr>
              </thead>
              <tbody>
                {performanceBreakdownData.map((row) => (
                  <WorkflowsTableRow key={row.workflow}>
                    <td>{row.workflow}</td>
                    <td>{row.applies}</td>
                    <td>
                      {row.complete.value}{" "}
                      <span style={{ color: "#6A7185", fontWeight: 400, fontSize: 14 }}>
                        ({row.complete.percent}%)
                      </span>
                    </td>
                    <td>{row.dropoff}</td>
                    <td>{row.avgTime}</td>
                    <td>{row.cpa}</td>
                  </WorkflowsTableRow>
                ))}
              </tbody>
            </StyledTable>
          </BreakdownSectionContainer>
        </Section>
        {/* <Footer>
        © 2025 Joveo.com | Terms of Service | Privacy Policy
      </Footer> */}
      </MainContent>
    </PageContainer>
  );
};

export default ApplyAnalytics;
