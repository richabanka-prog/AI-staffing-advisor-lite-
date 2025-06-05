// Apply Analytics Page
// Figma: https://www.figma.com/design/YsTX77shB9S2y1iRz9dIrf/Apply-Analytics?node-id=401-8321&t=xmSkhsWZYE7tecoC-4
import React, { useState } from 'react';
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
  BreakdownChartDescription
} from './styles';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import styled from 'styled-components';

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
    <path d="M10 18.333c1.375 0 2.5-1.125 2.5-2.5h-5c0 1.375 1.125 2.5 2.5 2.5zm6.667-5V9.167c0-3.042-1.958-5.625-5-6.292V2.5a1.667 1.667 0 10-3.334 0v.375c-3.042.667-5 3.25-5 6.292v4.166L2.5 15v.833h15V15l-1.833-1.667z" fill="#A0AEC0" />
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
    <path d="M10 5.5L11.7553 8.90983L15.5106 9.40983L12.7553 11.8402L13.5106 15.5902L10 13.5L6.48944 15.5902L7.24472 11.8402L4.48944 9.40983L8.24472 8.90983L10 5.5Z" fill="#F3A309" />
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
    <path d="M8 3V13M3 8H13" stroke="#283593" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrendUpSVG = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 5L4 2L7 5" stroke="#388E3C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrendDownSVG = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 3L4 6L7 3" stroke="#D32F2F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MiniGraphSVG = ({ color = '#388E3C' }) => (
  <svg width="100%" height="56" viewBox="0 0 174 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="174" height="56" fill={color} fillOpacity="0.12" />
    <polyline points="0,40 30,30 60,35 90,20 120,25 150,10 174,15" fill="none" stroke={color} strokeWidth="2" />
  </svg>
);

const DropdownArrowSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6L8 10L12 6" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#F4F5FB" />
    <path d="M10 20L16 12L22 20" stroke="#388E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MultiApplyIconSVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#F4F5FB" />
    <rect x="10" y="10" width="12" height="12" rx="3" fill="#649EF5" />
  </svg>
);

const ReengagementIconSVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#F4F5FB" />
    <path d="M16 10V22M10 16H22" stroke="#F2C634" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ExperienceIconSVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#F4F5FB" />
    <circle cx="16" cy="16" r="6" fill="#1976D2" />
  </svg>
);

const CompetitorLogo1SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#E3F2FD" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#1976D2" fontFamily="Arial">A</text>
  </svg>
);

const CompetitorLogo2SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FFF3E0" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#F57C00" fontFamily="Arial">B</text>
  </svg>
);

const CompetitorLogo3SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#E8F5E9" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#388E3C" fontFamily="Arial">C</text>
  </svg>
);

const CompetitorLogo4SVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FCE4EC" />
    <text x="16" y="21" textAnchor="middle" fontSize="16" fill="#D81B60" fontFamily="Arial">D</text>
  </svg>
);

const lowPerformersData = [
  { name: 'Job Board A', metric: 'Drop offs', value: '62%', color: '#1976D2', initial: 'A' },
  { name: 'Job Board B', metric: 'Multi-apply', value: '12%', color: '#F57C00', initial: 'B' },
  { name: 'Job Board C', metric: 'Re-engagement', value: '8%', color: '#388E3C', initial: 'C' },
  { name: 'Job Board D', metric: 'Experience', value: '54', color: '#D81B60', initial: 'D' },
];

// Styled components for Candidate re-engagement widget
const ReengagementContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;
const ReengagementStatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 40px;
  border-bottom: 1px dashed #B3B8C2;
  padding-bottom: 20px;
  margin-bottom: 20px;
`;
const ReengagementStat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;
const ReengagementStatValue = styled.div`
  font-size: 32px;
  font-weight: 600;
  color: #232B3A;
`;
const ReengagementStatSub = styled.div`
  color: #6A7185;
  font-size: 15px;
  margin-top: 4px;
`;
const ReengagementStatPercent = styled.span`
  font-size: 20px;
  color: #6A7185;
  font-weight: 500;
  margin-left: 4px;
`;
const OpportunitiesCard = styled.div`
  background: #F6F8FF;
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
  font-weight: 600;
  color: #232B3A;
  font-size: 16px;
`;
const OpportunitiesValue = styled.span`
  font-weight: 700;
  color: #F57C00;
  font-size: 20px;
`;
const OpportunitiesPercent = styled.span`
  font-size: 16px;
  color: #F57C00;
  font-weight: 700;
  margin-left: 4px;
`;
const OpportunitiesDesc = styled.div`
  color: #6A7185;
  font-size: 15px;
  margin-top: 2px;
`;

const performanceBreakdownData = [
  { workflow: 'Laboratory Assistants', applies: 1027, complete: { value: 789, percent: 76.83 }, dropoff: '22.2%', avgTime: '3m : 24s', cpa: '$24.9' },
  { workflow: 'Doctors', applies: 1563, complete: { value: 1123, percent: 81.6 }, dropoff: '18.8%', avgTime: '5m : 12s', cpa: '$31.3' },
  { workflow: 'Technicians', applies: 834, complete: { value: 654, percent: 70.5 }, dropoff: '25.0%', avgTime: '7m : 45s', cpa: '$45.0' },
  { workflow: 'Receptionist', applies: 1294, complete: { value: 890, percent: 75.2 }, dropoff: '15.5%', avgTime: '10m : 30s', cpa: '$28.7' },
  { workflow: 'Research Assistants', applies: 1721, complete: { value: 1234, percent: 82.1 }, dropoff: '30.1%', avgTime: '12m : 15s', cpa: '$36.2' },
  { workflow: 'Registered Nurse', applies: 906, complete: { value: 432, percent: 45 }, dropoff: '12.3%', avgTime: '15m : 50s', cpa: '$50.5' },
];

const BreakdownSectionContainer = styled.section`
  background: #fff;
  border-radius: 16px;
  padding: 24px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  /* font-family: 'SF Pro Text, sans-serif'; */
  font-size: 16px;
  color: #232B3A;
  th, td {
    padding: 16px 20px;
    border: 1px solid #E2E8F0;
    background: #fff;
  }
  th {
    background: #F6F8FF;
    font-weight: 500;
    text-align: left;
  }
  th:first-child, td:first-child {
    text-align: left;
  }
`;

// Styled component for Workflows table row with grid line
const WorkflowsTableRow = styled.tr`
  border-bottom: 1px solid #E2E8F0;
  &:last-child {
    border-bottom: none;
  }
`;

const WorkflowsCard = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16,24,40,0.08);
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
  /* font-family: 'SF Pro Text, sans-serif'; */
  font-size: 16px;
  font-weight: 700;
  color: #232B3A;
  margin-right: 18px;
`;
const WorkflowsDropdown = styled.button`
  background: #fff;
  border: 1.5px solid #E2E8F0;
  border-radius: 8px;
  padding: 8px 20px;
  font-size: 16px;
  color: #232B3A;
  font-family: 'SF Pro Text, sans-serif';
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
  color: #6A7185;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  background: none;
  border: none;
`;
const WorkflowsTableBody = styled.tbody``;
const WorkflowsTableCell = styled.td`
  padding: 14px 0;
  font-size: 16px;
  color: #232B3A;
  font-weight: 500;
  vertical-align: middle;
`;
const TrendCell = styled(WorkflowsTableCell)`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${props => props.positive ? '#4FAD53' : '#D32F2F'};
  font-weight: 500;
`;
const HelperCard = styled.div`
  margin-top: 18px;
  background: #F8F7FF;
  border: 1.5px solid #B9A9F7;
  border-radius: 10px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #232B3A;
  font-size: 16px;
  font-weight: 500;
`;

const workflowsData = [
  { form: 'Laboratory Assistants', avg: '3:04 min', trend: -0.4 },
  { form: 'Doctors', avg: '4:01 min', trend: 1.2 },
  { form: 'Technicians', avg: '1:26 min', trend: -1.7 },
  { form: 'Receptionist', avg: '2:02 min', trend: 3.0 },
  { form: 'Research Assistants', avg: '1:00 min', trend: -4.1 },
  { form: 'Registered Nurse', avg: '3:43 min', trend: -2.4 },
];

function TrendIcon({ value }) {
  return value < 0 ? (
    <svg width="16" height="16" style={{ color: '#4FAD53' }}><path d="M4 10l4-4 4 4" stroke="#4FAD53" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg width="16" height="16" style={{ color: '#D32F2F' }}><path d="M4 6l4 4 4-4" stroke="#D32F2F" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function WorkflowsWidget() {
  return (
    <WorkflowsCard>
      <WorkflowsHeader>
        <WorkflowsTitle>Workflows</WorkflowsTitle>
        <WorkflowsDropdown>
          Average time to apply
          <svg width="16" height="16" fill="none"><path d="M4 6l4 4 4-4" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </WorkflowsDropdown>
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
          {workflowsData.map(row => (
            <WorkflowsTableRow key={row.form}>
              <WorkflowsTableCell>{row.form}</WorkflowsTableCell>
              <WorkflowsTableCell>{row.avg}</WorkflowsTableCell>
              <TrendCell positive={row.trend < 0}>
                <TrendIcon value={row.trend} />
                {Math.abs(row.trend).toFixed(1)}s
              </TrendCell>
            </WorkflowsTableRow>
          ))}
        </WorkflowsTableBody>
      </WorkflowsTable>
      <HelperCard>
        <svg width="24" height="24" fill="none"><circle cx="12" cy="12" r="12" fill="#E3E0FF" /><path d="M12 7l1.09 4.26L17 12.27l-3 2.87.82 3.88L12 17.77l-2.82 2.25L10 15.14l-3-2.87 3.91-1.01L12 7z" fill="#8B5CF6" /></svg>
        21.7% of candidates already apply to multiple roles. Suggesting openings for receptionists can drive more applications.
      </HelperCard>
    </WorkflowsCard>
  );
}

function BreakdownSection() {
  return (
    <Section style={{ background: 'none' }}>
      <BreakdownSectionContainer>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 18 }}>
          <span style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 700, color: '#232B3A', marginRight: 18 }}>
            Performance breakdown by
          </span>
          <WorkflowsDropdown style={{ marginRight: 8 }}>
            Workflows
            <svg width="16" height="16" fill="none"><path d="M4 6l4 4 4-4" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
                <td>{row.complete.value} <span style={{ color: '#6A7185', fontWeight: 400, fontSize: 14 }}>({row.complete.percent}%)</span></td>
                <td>{row.dropoff}</td>
                <td>{row.avgTime}</td>
                <td>{row.cpa}</td>
              </WorkflowsTableRow>
            ))}
          </tbody>
        </StyledTable>
        <HelperCard style={{ marginTop: 18 }}>
          <svg width="24" height="24" fill="none"><circle cx="12" cy="12" r="12" fill="#E3E0FF" /><path d="M12 7l1.09 4.26L17 12.27l-3 2.87.82 3.88L12 17.77l-2.82 2.25L10 15.14l-3-2.87 3.91-1.01L12 7z" fill="#8B5CF6" /></svg>
          Workflows with higher drop-off rates may need shorter forms or clearer instructions to improve completion rates.
        </HelperCard>
      </BreakdownSectionContainer>
    </Section>
  );
}

const ApplyAnalytics = () => {
  const [optimised, setOptimised] = useState(false);
  // Example data for the column chart
  const defaultData = [180, 320, 260, 380, 300, 220, 340];
  const optimisedData = [220, 360, 300, 400, 340, 260, 380];

  const [showOptimised, setShowOptimised] = useState(false);

  const defaultDropoffData = [22, 31, 45, 12, 16, 14, 11, 29, 4];
  const optimisedDropoffData = [12, 18, 25, 8, 10, 7, 6, 15, 2];
  const defaultSummary = { value: '43%', trendText: '-2.8% from last month', color: '#4FAD53' };
  const optimisedSummary = { value: '28%', trendText: '-15% with optimisation', color: '#4FAD53' };

  return (
    <PageContainer>
      <TopHeader>
        {/* Logo, Analytics, Programmatic, breadcrumb (all in one row), dropdown below breadcrumb, right profile/notification */}
        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 24, height: 24, background: '#fff', borderRadius: '50%' }} />
            <span style={{ color: '#fff', fontWeight: 500, fontSize: 16 }}>Analytics</span>
            <span style={{ color: '#fff', fontWeight: 500, fontSize: 16 }}>Programmatic</span>
          </div>
          <div style={{ display: 'flex', flexDirection: "column", gap: 16 }}>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginLeft: 16 }}>All accounts &gt; Demo account &gt; Campaign</span>
            <button style={{ padding: '8px 8px', border: '1px solid #283593', borderRadius: 4, background: '#1C2536', color: '#fff', fontWeight: 500, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              Demo account
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6L8 10L12 6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 18.333c1.375 0 2.5-1.125 2.5-2.5h-5c0 1.375 1.125 2.5 2.5 2.5zm6.667-5V9.167c0-3.042-1.958-5.625-5-6.292V2.5a1.667 1.667 0 10-3.334 0v.375c-3.042.667-5 3.25-5 6.292v4.166L2.5 15v.833h15V15l-1.833-1.667z" fill="#283593" />
          </svg>
          <div style={{
            width: 32,
            height: 32,
            background: '#485ABB',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 600,
            fontSize: 16
          }}>
            S
          </div>
        </div>
      </TopHeader>
      <LeftNav>
        <LeftNavList>
          <LeftNavItem><BarChartSVG /></LeftNavItem>
          <LeftNavItem><ReportSVG /></LeftNavItem>
          <LeftNavItem><BarChartSVG /></LeftNavItem>
          <LeftNavItem><MedalSVG /></LeftNavItem>
        </LeftNavList>
      </LeftNav>
      <MainContent>
        <Breadcrumb>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ margin: '0 4px 0 0', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg">
            <path d="M10 4L6 8L10 12" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Home</span>
        </Breadcrumb>
        {/* Header and Filters (node: 401:8325) */}
        <Section style={{ background: 'none' }}>
          <HeaderFiltersRow>
            <HeaderLeft style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <HeaderTitle>Apply Analytics</HeaderTitle>
                <ProBadge>
                  <ProBadgeIcon><ProIconSVG /></ProBadgeIcon>
                  Pro feature
                </ProBadge>
              </div>
              <AddFilterButton style={{ marginTop: 8, background: "none" }}>
                <AddFilterIcon><AddFilterSVG /></AddFilterIcon>
                Add filter
              </AddFilterButton>
            </HeaderLeft>
            <HeaderRight>
              <DateFilter>
                <DateFilterIcon><CalendarSVG /></DateFilterIcon>
                <DateFilterLabel>This month</DateFilterLabel>
                <DateFilterRange>1 Mar 2025 - 31 Mar 2025</DateFilterRange>
              </DateFilter>
            </HeaderRight>
          </HeaderFiltersRow>
        </Section>
        {/* Summary Cards (node: 401:8338) */}
        <Section style={{ background: 'none' }}>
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
                <SummaryCardTrendIcon><TrendUpSVG /></SummaryCardTrendIcon>
                12.30% from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <MiniGraphSVG color="#388E3C" />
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
                <SummaryCardTrendIcon><TrendDownSVG /></SummaryCardTrendIcon>
                1 min from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <MiniGraphSVG color="#388E3C" />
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
                <SummaryCardTrendIcon><TrendUpSVG /></SummaryCardTrendIcon>
                5% from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <MiniGraphSVG color="#388E3C" />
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
                <SummaryCardTrendIcon><TrendUpSVG /></SummaryCardTrendIcon>
                7 from last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <MiniGraphSVG color="#388E3C" />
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
                <SummaryCardTrendIcon><TrendDownSVG /></SummaryCardTrendIcon>
                $2 lower than last month
              </SummaryCardTrend>
              <SummaryCardGraph>
                <MiniGraphSVG color="#388E3C" />
              </SummaryCardGraph>
            </SummaryCard>
          </SummaryCardsRow>
        </Section>
        {/* Application form breakdown by section */}
        <Section style={{ background: 'none' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 600, color: '#232B3A' }}>
                  Application form breakdown by
                </span>
                <button style={{
                  background: '#F7F8FA',
                  border: '1px solid #E2E8F0',
                  borderRadius: 8,
                  padding: '8px 20px',
                  fontSize: 16,
                  color: '#232B3A',
                  fontFamily: 'SF Pro Text, sans-serif',
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}>
                  Drop off rate
                  <svg width="16" height="16" fill="none"><path d="M4 6l4 4 4-4" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: '#6A7185', fontSize: 16, fontWeight: 500, marginRight: 8 }}>Show optimised state</span>
                <div
                  style={{
                    width: 40,
                    height: 24,
                    borderRadius: 32,
                    background: showOptimised ? '#202A76' : '#F3F4F6',
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onClick={() => setShowOptimised((prev) => !prev)}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: '#fff',
                      boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.1), 0px 1px 2px 0px rgba(0,0,0,0.06)',
                      position: 'absolute',
                      left: showOptimised ? 18 : 2,
                      top: 2,
                      transition: 'left 0.2s',
                    }}
                  />
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 32, marginBottom: 8, padding: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
                <div style={{ color: '#6A7185', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Average drop off rate</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#232B3A', lineHeight: 1 }}>43%</div>
                <div style={{ color: '#4FAD53', fontSize: 12, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <svg width="16" height="16" fill="none"><path d="M4 10l4-4 4 4" stroke="#4FAD53" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  -2.8% from last month
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0, width: "100%" }}>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: { type: 'column', backgroundColor: 'transparent', spacing: [0, 0, 0, 0], height: 250 },
                    title: { text: null },
                    xAxis: {
                      categories: [
                        'Sign up',
                        'Contact information',
                        'Resume upload',
                        'Work experience',
                        'Educational Information',
                        'Disability & ethnicity questions',
                        'Compensation questions',
                        'Job related questions',
                        'Review details'
                      ],
                      labels: { style: { color: '#6A7185', fontSize: 15, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 400 }, autoRotation: false },
                      lineColor: '#E2E8F0',
                      lineWidth: 1,
                    },
                    yAxis: {
                      min: 0,
                      max: 50,
                      tickInterval: 10,
                      title: { text: 'Drop off rate', style: { color: '#6A7185', fontSize: 15, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 } },
                      labels: { style: { color: '#6A7185', fontSize: 15 } },
                      gridLineColor: '#F4F5FB',
                    },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    plotOptions: {
                      column: {
                        borderRadius: 6,
                        pointPadding: 0.4,
                        groupPadding: 0.05,
                        color: '#7681E8',
                        borderWidth: 0,
                        states: { hover: { color: '#7681E8' } },
                      },
                    },
                    series: [{
                      data: showOptimised ? optimisedDropoffData : defaultDropoffData,
                      color: '#7681E8',
                    }],
                  }}
                />
              </div>
            </div>
            <div style={{
              marginTop: 24,
              background: '#F7F8FA',
              border: '1.5px solid #B9A9F7',
              borderRadius: 8,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: '#6A7185',
              fontSize: 16,
              fontFamily: 'SF Pro Text, sans-serif'
            }}>
              <svg width="24" height="24" fill="none"><circle cx="12" cy="12" r="12" fill="#E3E0FF" /><path d="M12 7l1.09 4.26L17 12.27l-3 2.87.82 3.88L12 17.77l-2.82 2.25L10 15.14l-3-2.87 3.91-1.01L12 7z" fill="#8B5CF6" /></svg>
              <span><b>High drop-off at Resume Upload (46%)</b>, consider allowing candidates to skip or auto-fill details to improve completion rates.</span>
            </div>
          </div>
        </Section>
        {/* Performance Cards (node: 401:8411) */}
        <Section style={{ background: 'none' }}>
          <PerformanceCardsRow>
            {/* Card 1: Drop offs */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><DropOffIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Drop offs</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {/* You (current) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>You</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>43%</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10, marginBottom: 8 }}>
                  <PerformanceCardBarFill style={{ width: '43%', background: '#6E78D9', height: 8, top: 0, zIndex: 2, position: 'absolute' }} />
                </PerformanceCardBar>
                {/* Optimised */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>Optimised</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>28%</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10 }}>
                  <PerformanceCardBarFill style={{ width: '28%', background: '#85CB8B', height: 8, top: 0, zIndex: 1, position: 'absolute' }} />
                </PerformanceCardBar>
              </div>
              <PerformanceCardTrend style={{ textAlign: 'right', width: '100%', color: '#388E3C' }}>19% lower with optimisation</PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 2: Multi-apply */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><MultiApplyIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Multi-apply</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {/* You (current) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>You</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>21.7%</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10, marginBottom: 8 }}>
                  <PerformanceCardBarFill style={{ width: '21.7%', background: '#6E78D9', height: 8, top: 0, zIndex: 2, position: 'absolute' }} />
                </PerformanceCardBar>
                {/* Optimised */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>Optimised</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>30%</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10 }}>
                  <PerformanceCardBarFill style={{ width: '30%', background: '#85CB8B', height: 8, top: 0, zIndex: 1, position: 'absolute' }} />
                </PerformanceCardBar>
              </div>
              <PerformanceCardTrend style={{ textAlign: 'right', width: '100%', color: '#388E3C' }}>44.3% higher with optimisation</PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 3: Candidate re-engagement */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><ReengagementIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Candidate re-engagement</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {/* You (current) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>You</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>26.6%</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10, marginBottom: 8 }}>
                  <PerformanceCardBarFill style={{ width: '26.6%', background: '#6E78D9', height: 8, top: 0, zIndex: 2, position: 'absolute' }} />
                </PerformanceCardBar>
                {/* Optimised */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>Optimised</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>38%</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10 }}>
                  <PerformanceCardBarFill style={{ width: '38%', background: '#85CB8B', height: 8, top: 0, zIndex: 1, position: 'absolute' }} />
                </PerformanceCardBar>
              </div>
              <PerformanceCardTrend style={{ textAlign: 'right', width: '100%', color: '#388E3C' }}>41.4% higher with optimisation</PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 4: Candidate experience rating */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><ExperienceIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Candidate experience rating</PerformanceCardTitle>
              </PerformanceCardHeader>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {/* You (current) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>You</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>78</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10, marginBottom: 8 }}>
                  <PerformanceCardBarFill style={{ width: '78%', background: '#6E78D9', height: 8, top: 0, zIndex: 2, position: 'absolute' }} />
                </PerformanceCardBar>
                {/* Optimised */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 2 }}>
                  <span style={{ color: '#3D4759', fontSize: 12 }}>Optimised</span>
                  <span style={{ color: '#1A202C', fontSize: 14, fontWeight: 600 }}>88</span>
                </div>
                <PerformanceCardBar style={{ position: 'relative', height: 10 }}>
                  <PerformanceCardBarFill style={{ width: '88%', background: '#85CB8B', height: 8, top: 0, zIndex: 1, position: 'absolute' }} />
                </PerformanceCardBar>
              </div>
              <PerformanceCardTrend style={{ textAlign: 'right', width: '100%', color: '#388E3C' }}>10% higher with optimisation</PerformanceCardTrend>
            </PerformanceCard>
          </PerformanceCardsRow>
        </Section>
        {/* Dual Charts Section */}
        <Section style={{ background: 'none' }}>
          <div style={{ display: 'flex', gap: 24, width: '100%' }}>
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, boxShadow: '0 1px 2px rgba(16,24,40,0.08)', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 600, color: '#3D4759', marginRight: 16 }}>Breakdown by</span>
                <button style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 4, padding: '6px 16px', fontSize: 14, color: '#3D4759', fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500, marginRight: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Source <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6L8 10L12 6" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 4, padding: '6px 16px', fontSize: 14, color: '#3D4759', fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Last 6 months <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6L8 10L12 6" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
              <HighchartsReact
                highcharts={Highcharts}
                options={{
                  chart: { type: 'area', backgroundColor: 'transparent', height: 240 },
                  title: { text: null },
                  xAxis: {
                    categories: ['0-2', '2-4', '4-6', '6-8'],
                    title: { text: 'Time to apply (minutes)', style: { color: '#6A7185', fontSize: 13, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 } },
                    labels: { style: { color: '#6A7185', fontSize: 12 } },
                    tickmarkPlacement: 'on',
                    tickPlacement: 'on',
                    startOnTick: true,
                    endOnTick: true,
                    min: 0,
                    max: 3,
                    minPadding: 0,
                    maxPadding: 0,
                  },
                  yAxis: {
                    title: {
                      text: 'Candidates',
                      style: { color: '#6A7185', fontSize: 13, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 },
                      align: 'middle',
                      rotation: 270,
                      y: 0
                    },
                    labels: { style: { color: '#6A7185', fontSize: 12 } },
                  },
                  legend: {
                    enabled: true,
                    align: 'center',
                    verticalAlign: 'bottom',
                    layout: 'horizontal',
                    itemStyle: { color: '#3D4759', fontWeight: 500, fontFamily: 'SF Pro Text, sans-serif', fontSize: 13 },
                    symbolHeight: 12,
                    symbolWidth: 24,
                    symbolRadius: 6,
                    y: 16
                  },
                  credits: { enabled: false },
                  plotOptions: {
                    area: {
                      stacking: 'normal',
                      lineWidth: 2,
                      marker: { enabled: false },
                      fillOpacity: 0.2,
                      pointPlacement: 'on',
                    }
                  },
                  series: [
                    { name: 'Indeed', data: [30, 50, 40, 60], color: '#6E78D9' },
                    { name: 'LinkedIn', data: [20, 30, 25, 35], color: '#85CB8B' },
                    { name: 'LinkedIn', data: [20, 30, 25, 35], color: '#85CB8B' },
                    { name: 'LinkedIn', data: [20, 30, 25, 35], color: '#85CB8B' },
                  ],
                }}
              />
            </div>
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, boxShadow: '0 1px 2px rgba(16,24,40,0.08)', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 600, color: '#3D4759', marginBottom: 16 }}>Comparison by source</div>
              <HighchartsReact
                highcharts={Highcharts}
                options={{
                  chart: { backgroundColor: 'transparent', height: 240 },
                  title: { text: null },
                  xAxis: {
                    categories: ['Indeed', 'LinkedIn', 'Monster', 'Glassdoor'],
                    labels: { style: { color: '#6A7185', fontSize: 12 } },
                    lineColor: '#929AAF',
                    lineWidth: 2,
                  },
                  yAxis: [
                    {
                      min: 0,
                      title: { text: 'Applies', enabled: true, style: { color: '#6A7185', fontSize: 13, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 } },
                      labels: { style: { color: '#6A7185', fontSize: 12 } },
                    },
                    {
                      min: 0,
                      title: { text: 'Conversion Rate (%)', style: { color: '#6A7185', fontSize: 13, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 } },
                      labels: {
                        style: { color: '#6A7185', fontSize: 12 },
                        formatter: function () { return (this.value * 100).toFixed(0) + '%'; }
                      },
                      opposite: true,
                    }
                  ],
                  legend: {
                    enabled: true,
                    align: 'center',
                    verticalAlign: 'bottom',
                    layout: 'horizontal',
                    itemStyle: { color: '#3D4759', fontWeight: 500, fontFamily: 'SF Pro Text, sans-serif', fontSize: 13 },
                    symbolHeight: 12,
                    symbolWidth: 24,
                    symbolRadius: 6,
                    y: 16
                  },
                  credits: { enabled: false },
                  plotOptions: {
                    column: {
                      pointWidth: 32,
                      borderRadius: 6,
                      color: '#6E78D9',
                      borderWidth: 0,
                    },
                    spline: {
                      color: '#649EF5',
                      lineWidth: 3,
                      marker: { enabled: false },
                    }
                  },
                  series: [
                    {
                      name: 'Applies',
                      type: 'column',
                      data: [120, 90, 60, 30],
                      color: '#6E78D9',
                      yAxis: 0,
                    },
                    {
                      name: 'Conversion Rate',
                      type: 'spline',
                      data: [40, 55, 30, 20],
                      color: '#649EF5',
                      yAxis: 1,
                    }
                  ],
                }}
              />
            </div>
          </div>
        </Section>
        {/* Workflows and second widget section */}
        <Section style={{ background: 'none' }}>
          <div style={{ display: 'flex', gap: 24, width: '100%' }}>
            {/* Workflows widget */}
            <div style={{ flex: 1 }}>
              <WorkflowsWidget />
            </div>
            {/* Candidate quality widget */}
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, boxShadow: '0 1px 2px rgba(16,24,40,0.08)', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 600, color: '#3D4759', marginRight: 16 }}>Candidate quality</span>
                <button style={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: 4, padding: '6px 16px', fontSize: 14, color: '#3D4759', fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Application to qualified application ratio <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6L8 10L12 6" stroke="#283593" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
              <div style={{ width: '100%' }}>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: { type: 'line', backgroundColor: 'transparent', spacingRight: 0, marginLeft: 48 },
                    title: { text: null },
                    xAxis: {
                      categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                      labels: { style: { color: '#6A7185', fontSize: 12 } },
                      lineColor: '#929AAF',
                      lineWidth: 2,
                      startOnTick: true,
                      endOnTick: false,
                      tickmarkPlacement: 'on',
                      min: 0,
                      max: 3,
                      minPadding: 0,
                      maxPadding: 0,
                    },
                    yAxis: {
                      min: 0,
                      title: { text: 'Ratio (%)', style: { color: '#6A7185', fontSize: 13, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 } },
                      labels: {
                        style: { color: '#6A7185', fontSize: 12 },
                        formatter: function () { return (this.value * 100).toFixed(0) + '%'; }
                      },
                    },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    plotOptions: {
                      line: {
                        lineWidth: 3,
                        marker: { enabled: false },
                        color: '#303F9F',
                        animation: false,
                        states: { hover: { color: '#303F9F' } },
                      },
                      series: {
                        pointPlacement: 'on',
                        groupPadding: 0,
                        pointPadding: 0,
                      }
                    },
                    series: [
                      {
                        name: 'Application to qualified application ratio',
                        data: [1.2, 1.4, 1.1, 1.5],
                        color: '#303F9F',
                      },
                    ],
                  }}
                />
              </div>
            </div>
          </div>
        </Section>
        {/* Candidate experience and Candidate re-engagement section */}
        <Section style={{ background: 'none' }}>
          <div style={{ display: 'flex', gap: 24, width: '100%' }}>
            {/* Candidate experience widget */}
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, boxShadow: '0 1px 2px rgba(16,24,40,0.08)', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 600, color: '#3D4759', marginBottom: 16 }}>Candidate experience</div>
              <div style={{ width: '100%' }}>
                <HighchartsReact
                  highcharts={Highcharts}
                  options={{
                    chart: { type: 'bar', backgroundColor: 'transparent', height: 220, marginLeft: 80 },
                    title: { text: null },
                    xAxis: {
                      categories: ['Positive', 'Negative', 'Neutral'],
                      title: { text: null },
                      labels: { style: { color: '#6A7185', fontSize: 14, fontFamily: 'SF Pro Text, sans-serif', fontWeight: 500 } },
                      lineColor: '#929AAF',
                      lineWidth: 2,
                    },
                    yAxis: {
                      min: 0,
                      title: { text: null },
                      labels: { style: { color: '#6A7185', fontSize: 13 } },
                      gridLineColor: '#F4F5FB',
                    },
                    legend: { enabled: false },
                    credits: { enabled: false },
                    plotOptions: {
                      bar: {
                        borderRadius: 6,
                        pointPadding: 0.2,
                        groupPadding: 0.1,
                        dataLabels: { enabled: true, style: { fontWeight: 600, color: '#3D4759', fontFamily: 'SF Pro Text, sans-serif' } },
                        pointWidth: 18,
                      },
                    },
                    series: [
                      {
                        name: 'Responses',
                        data: [68, 12, 20],
                        colorByPoint: true,
                        colors: ['#4FAD53', '#EF9A9A', '#FFCC80'],
                      },
                    ],
                  }}
                />
              </div>
            </div>
            {/* Candidate re-engagement widget */}
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, boxShadow: '0 1px 2px rgba(16,24,40,0.08)', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <div style={{ fontFamily: 'SF Pro Text, sans-serif', fontSize: 16, fontWeight: 600, color: '#3D4759', marginBottom: 16 }}>Candidate re-engagement</div>
              <ReengagementContainer>
                <ReengagementStatsRow>
                  <ReengagementStat>
                    <ReengagementStatValue>1624</ReengagementStatValue>
                    <ReengagementStatSub>Total drop offs</ReengagementStatSub>
                  </ReengagementStat>
                  <ReengagementStat>
                    <ReengagementStatValue>758<ReengagementStatPercent>(46.6%)</ReengagementStatPercent></ReengagementStatValue>
                    <ReengagementStatSub>Out of 1624, returned to fill application</ReengagementStatSub>
                  </ReengagementStat>
                  <ReengagementStat>
                    <ReengagementStatValue>432<ReengagementStatPercent>(56.9%)</ReengagementStatPercent></ReengagementStatValue>
                    <ReengagementStatSub>Out of 758, completed application after return</ReengagementStatSub>
                  </ReengagementStat>
                </ReengagementStatsRow>
                <OpportunitiesCard>
                  <OpportunitiesIcon>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="14" fill="#E3E0FF" />
                      <path d="M14 8L15.09 12.26L19 13.27L16 16.14L16.82 20.02L14 17.77L11.18 20.02L12 16.14L9 13.27L12.91 12.26L14 8Z" fill="#8B5CF6" />
                    </svg>
                  </OpportunitiesIcon>
                  <OpportunitiesContent>
                    <OpportunitiesHeader>
                      <OpportunitiesTitle>Opportunities Missed</OpportunitiesTitle>
                      <OpportunitiesValue>866<OpportunitiesPercent>(53%)</OpportunitiesPercent></OpportunitiesValue>
                    </OpportunitiesHeader>
                    <OpportunitiesDesc>
                      These candidates were not engaged. Consider proactive follow-up to reduce wastage. To minimize drop-offs, send reminders and offer a "Save & Continue Later" option.
                    </OpportunitiesDesc>
                  </OpportunitiesContent>
                </OpportunitiesCard>
              </ReengagementContainer>
            </div>
          </div>
        </Section>
        {/* Performance Breakdown By Section */}
        <BreakdownSection />
      </MainContent>
      <Footer>
        © 2025 Joveo.com | Terms of Service | Privacy Policy
      </Footer>
    </PageContainer>
  );
};

export default ApplyAnalytics; 