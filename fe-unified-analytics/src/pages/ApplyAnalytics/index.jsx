// Apply Analytics Page
// Figma: https://www.figma.com/design/YsTX77shB9S2y1iRz9dIrf/Apply-Analytics?node-id=401-8321&t=xmSkhsWZYE7tecoC-4
import React from 'react';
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
  LowPerformersAvatar
} from './styles';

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

const BreakdownChartSVG = () => (
  <svg width="100%" height="200" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="600" height="200" fill="#388E3C" fillOpacity="0.08" />
    <polyline points="0,180 100,120 200,140 300,60 400,100 500,40 600,80" fill="none" stroke="#388E3C" strokeWidth="4" />
  </svg>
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

const ApplyAnalytics = () => {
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
        <Section>
          <HeaderFiltersRow>
            <HeaderLeft style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <HeaderTitle>Apply Analytics</HeaderTitle>
                <ProBadge>
                  <ProBadgeIcon><ProIconSVG /></ProBadgeIcon>
                  Pro feature
                </ProBadge>
              </div>
              <AddFilterButton style={{ marginTop: 8 }}>
                <AddFilterIcon><AddFilterSVG /></AddFilterIcon>
                + Add filter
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
        <Section>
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
                <MiniGraphSVG color="#1976D2" />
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
                <MiniGraphSVG color="#649EF5" />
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
                <MiniGraphSVG color="#F2C634" />
              </SummaryCardGraph>
            </SummaryCard>
          </SummaryCardsRow>
        </Section>
        {/* Breakdown Chart (node: 401:8410) */}
        <Section>
          <BreakdownChartCard>
            <BreakdownChartHeader>
              <BreakdownChartTitle>Application form breakdown by</BreakdownChartTitle>
              <BreakdownChartControls>
                <BreakdownDropdown>
                  Drop off rate <DropdownArrowSVG />
                </BreakdownDropdown>
                <BreakdownToggle>
                  <ToggleSVG />
                  <BreakdownToggleLabel>Show optimised state</BreakdownToggleLabel>
                </BreakdownToggle>
              </BreakdownChartControls>
            </BreakdownChartHeader>
            <BreakdownChartArea>
              <BreakdownChartSVG />
            </BreakdownChartArea>
            <BreakdownFeedbackBox>
              <BreakdownFeedbackIcon><FeedbackIconSVG /></BreakdownFeedbackIcon>
              High drop-off at Resume Upload (46%), consider allowing candidates to skip or auto-fill details to improve completion rates.
            </BreakdownFeedbackBox>
          </BreakdownChartCard>
        </Section>
        {/* Performance Cards (node: 401:8411) */}
        <Section>
          <PerformanceCardsRow>
            {/* Card 1: Drop offs */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><DropOffIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Drop offs</PerformanceCardTitle>
              </PerformanceCardHeader>
              <PerformanceCardValue>43%</PerformanceCardValue>
              <PerformanceCardBar>
                <PerformanceCardBarFill style={{ width: '43%', background: '#388E3C' }} />
              </PerformanceCardBar>
              <PerformanceCardTrend>19% lower with optimisation</PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 2: Multi-apply */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><MultiApplyIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Multi-apply</PerformanceCardTitle>
              </PerformanceCardHeader>
              <PerformanceCardValue>21.7%</PerformanceCardValue>
              <PerformanceCardBar>
                <PerformanceCardBarFill style={{ width: '21.7%', background: '#649EF5' }} />
              </PerformanceCardBar>
              <PerformanceCardTrend>44.3% higher with optimisation</PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 3: Candidate re-engagement */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><ReengagementIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Candidate re-engagement</PerformanceCardTitle>
              </PerformanceCardHeader>
              <PerformanceCardValue>26.6%</PerformanceCardValue>
              <PerformanceCardBar>
                <PerformanceCardBarFill style={{ width: '26.6%', background: '#F2C634' }} />
              </PerformanceCardBar>
              <PerformanceCardTrend>41.4% higher with optimisation</PerformanceCardTrend>
            </PerformanceCard>
            {/* Card 4: Candidate experience rating */}
            <PerformanceCard>
              <PerformanceCardHeader>
                <PerformanceCardIcon><ExperienceIconSVG /></PerformanceCardIcon>
                <PerformanceCardTitle>Candidate experience rating</PerformanceCardTitle>
              </PerformanceCardHeader>
              <PerformanceCardValue>78</PerformanceCardValue>
              <PerformanceCardBar>
                <PerformanceCardBarFill style={{ width: '78%', background: '#1976D2' }} />
              </PerformanceCardBar>
              <PerformanceCardTrend>10% higher with optimisation</PerformanceCardTrend>
            </PerformanceCard>
          </PerformanceCardsRow>
        </Section>
        {/* Competitor Cards (node: 401:8699) */}
        <Section>
          <CompetitorCardsRow>
            {/* Card 1: Competitor A */}
            <CompetitorCard>
              <CompetitorCardHeader>
                <CompetitorCardLogo><CompetitorLogo1SVG /></CompetitorCardLogo>
                <CompetitorCardTitle>Competitor A</CompetitorCardTitle>
              </CompetitorCardHeader>
              <CompetitorCardValue>38%</CompetitorCardValue>
              <CompetitorCardTrend>5% lower than you</CompetitorCardTrend>
            </CompetitorCard>
            {/* Card 2: Competitor B */}
            <CompetitorCard>
              <CompetitorCardHeader>
                <CompetitorCardLogo><CompetitorLogo2SVG /></CompetitorCardLogo>
                <CompetitorCardTitle>Competitor B</CompetitorCardTitle>
              </CompetitorCardHeader>
              <CompetitorCardValue>41%</CompetitorCardValue>
              <CompetitorCardTrend>2% lower than you</CompetitorCardTrend>
            </CompetitorCard>
            {/* Card 3: Competitor C */}
            <CompetitorCard>
              <CompetitorCardHeader>
                <CompetitorCardLogo><CompetitorLogo3SVG /></CompetitorCardLogo>
                <CompetitorCardTitle>Competitor C</CompetitorCardTitle>
              </CompetitorCardHeader>
              <CompetitorCardValue>47%</CompetitorCardValue>
              <CompetitorCardTrend>4% higher than you</CompetitorCardTrend>
            </CompetitorCard>
            {/* Card 4: Competitor D */}
            <CompetitorCard>
              <CompetitorCardHeader>
                <CompetitorCardLogo><CompetitorLogo4SVG /></CompetitorCardLogo>
                <CompetitorCardTitle>Competitor D</CompetitorCardTitle>
              </CompetitorCardHeader>
              <CompetitorCardValue>50%</CompetitorCardValue>
              <CompetitorCardTrend>7% higher than you</CompetitorCardTrend>
            </CompetitorCard>
          </CompetitorCardsRow>
        </Section>
        {/* Low Performers Table (node: 401:8809) */}
        <Section>
          <LowPerformersTableCard>
            <LowPerformersTable>
              <LowPerformersTableHead>
                <tr>
                  <LowPerformersTableHeaderCell>Source</LowPerformersTableHeaderCell>
                  <LowPerformersTableHeaderCell>Metric</LowPerformersTableHeaderCell>
                  <LowPerformersTableHeaderCell>Value</LowPerformersTableHeaderCell>
                </tr>
              </LowPerformersTableHead>
              <LowPerformersTableBody>
                {lowPerformersData.map((row, idx) => (
                  <LowPerformersTableRow key={row.name}>
                    <LowPerformersTableCell>
                      <LowPerformersAvatar style={{ background: '#F4F5FB', color: row.color }}>{row.initial}</LowPerformersAvatar>
                      <span style={{ marginLeft: 12 }}>{row.name}</span>
                    </LowPerformersTableCell>
                    <LowPerformersTableCell>{row.metric}</LowPerformersTableCell>
                    <LowPerformersTableCell>{row.value}</LowPerformersTableCell>
                  </LowPerformersTableRow>
                ))}
              </LowPerformersTableBody>
            </LowPerformersTable>
          </LowPerformersTableCard>
        </Section>
      </MainContent>
      <Footer>
        © 2025 Joveo.com | Terms of Service | Privacy Policy
      </Footer>
    </PageContainer>
  );
};

export default ApplyAnalytics; 