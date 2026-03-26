import styled from "styled-components";

export const PageContainer = styled.div`
  background: #f4f5fb;
  /* min-height: 100vh;
  width: 100vw; */
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const TopHeader = styled.header`
  width: 100%;
  height: 72px;
  background: #1c2536;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  box-sizing: border-box;
`;

export const TopHeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const TopHeaderLogo = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TopHeaderTitle = styled.div`
  color: #fff;
  font-family: "SF Pro Display", sans-serif;
  font-size: 18px;
  font-weight: 400;
  line-height: 2em;
`;

export const TopHeaderBreadcrumb = styled.div`
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
  font-family: "San Francisco", sans-serif;
  margin-left: 12px;
`;

export const TopHeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

export const TopHeaderProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TopHeaderProfileCircle = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #485abb;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
`;

export const TopHeaderProfileName = styled.div`
  color: #fff;
  font-size: 14px;
  font-family: "San Francisco", sans-serif;
  font-weight: 500;
`;

export const TopHeaderNotification = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 50%;
`;

export const Sidebar = styled.nav`
  width: 64px;
  background: #fff;
  border-right: 1px solid #e2e8f0;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 72px;
  box-sizing: border-box;
`;

export const LeftNav = styled.nav`
  width: 64px;
  background: #fff;
  border-right: 1px solid #e2e8f0;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 69px;
  box-sizing: border-box;
`;

export const LeftNavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
`;

export const LeftNavItem = styled.li`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  cursor: pointer;
  &:hover {
    background: #f4f5fb;
  }
`;

export const MainContent = styled.main`
  /* margin-left: 64px; */
  padding: 2rem;
  /* width: calc(100vw - 64px);
  box-sizing: border-box; */
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
  color: #283593;
`;

export const Section = styled.section`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04);
  /* padding: 0 1.5rem; */
  /* margin-bottom: 24px; */
`;

export const Footer = styled.div`
  width: 100%;
  background: #fff;
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  padding: 16px 0;
  text-align: center;
  color: #252f3f;
  font-size: 14px;
  font-weight: 500;
`;

export const HeaderFiltersRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 16px;
  background: transparent;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const HeaderTitle = styled.h1`
  font-family: "San Francisco", sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: #101828;
  margin: 0;
`;

export const ProBadge = styled.div`
  display: flex;
  align-items: center;
  background: #fcfdfe;
  border: 1px solid #e2e8f0;
  border-radius: 40px;
  padding: 2px 12px;
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  margin-left: 8px;
`;

export const ProBadgeIcon = styled.div`
  width: 20px;
  height: 20px;
  margin-right: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const HeaderAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f2c634;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 16px;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const DateFilter = styled.div`
  display: flex;
  align-items: center;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 8px 16px;
  gap: 8px;
  font-size: 12px;
  font-family: "San Francisco", sans-serif;
  color: #373f50;
`;

export const DateFilterIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #373f50;
`;

export const DateFilterLabel = styled.div`
  font-weight: 500;
  font-size: 12px;
`;

export const DateFilterRange = styled.div`
  font-size: 12px;
  color: #373f50;
`;

export const AddFilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  color: #283593;
  border: none;
  font-family: "SF Pro Display", sans-serif;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  padding: 16px 0;
  border-radius: 4px;
  transition: background 0.2s;
  &:hover {
    background: #f4f5fb;
  }
`;

export const AddFilterIcon = styled.div`
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SummaryCardsRow = styled.div`
  display: flex;
  gap: 24px;
  width: 100%;
`;

export const SummaryCard = styled.div`
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
  padding: 24px;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  opacity: 0.8;
`;

export const SummaryCardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;

export const SummaryCardTitle = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #1a202c;
  margin-bottom: 4px;
`;

export const SummaryCardValue = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
`;

export const SummaryCardTrend = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #6a7185;
`;

export const SummaryCardTrendIcon = styled.div`
  width: 8px;
  height: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SummaryCardGraph = styled.div`
  width: 100%;
  height: 56px;
  margin-top: 8px;
  display: flex;
  align-items: flex-end;
`;

export const BreakdownChartCard = styled.div`
  background: #fff;
  border: 1px solid #e7e7e7;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
  padding: 24px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const BreakdownChartHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 16px;
`;

export const BreakdownChartTitle = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

export const BreakdownChartControls = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const BreakdownDropdown = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  color: #3d4759;
  cursor: pointer;
  font-family: "San Francisco", sans-serif;
  font-weight: 500;
`;

export const BreakdownToggle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const BreakdownToggleSwitch = styled.div`
  width: 34px;
  height: 20px;
  border-radius: 32px;
  background: rgba(26, 32, 44, 0.4);
  display: flex;
  align-items: center;
  position: relative;
`;

export const BreakdownToggleCircle = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0px 1px 3px 0px rgba(0, 0, 0, 0.1),
    0px 1px 2px 0px rgba(0, 0, 0, 0.06);
  position: absolute;
  left: 0;
  top: 0;
`;

export const BreakdownToggleLabel = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-family: "San Francisco", sans-serif;
  font-weight: 400;
`;

export const BreakdownChartArea = styled.div`
  width: 100%;
  min-height: 250px;
  background: #f4f5fb;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BreakdownFeedbackBox = styled.div`
  margin-top: 24px;
  background: rgba(228, 232, 255, 0.43);
  border: 1px solid;
  border-image: linear-gradient(90deg, #1976d2 5%, #283593 36%, #ec407a 100%) 1;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 14px;
  font-family: "San Francisco", sans-serif;
`;

export const BreakdownFeedbackIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PerformanceCardsRow = styled.div`
  display: flex;
  gap: 24px;
  width: 100%;
`;

export const PerformanceCard = styled.div`
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
  padding: 24px;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const PerformanceCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const PerformanceCardIcon = styled.div`
  /* width: 32px;
  height: 32px; */
  display: flex;
  align-items: center;
  justify-content: center;
  /* background: #F4F5FB; */
  /* border-radius: 50%; */
`;

export const PerformanceCardTitle = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

export const PerformanceCardValue = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: #1a202c;
`;

export const PerformanceCardBar = styled.div`
  width: 100%;
  height: 8px;
  background: #f4f5fb;
  border-radius: 4px;
  margin: 8px 0;
  position: relative;
`;

export const PerformanceCardBarFill = styled.div`
  height: 8px;
  border-radius: 4px;
  background: #649ef5;
  position: absolute;
  left: 0;
  top: 0;
`;

export const PerformanceCardTrend = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  font-size: 14px;
  color: #6a7185;
  margin-top: 4px;
`;

export const CompetitorCardsRow = styled.div`
  display: flex;
  gap: 24px;
  width: 100%;
  margin-top: 24px;
`;

export const CompetitorCard = styled.div`
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
  padding: 20px 24px;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CompetitorCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const CompetitorCardLogo = styled.div`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CompetitorCardTitle = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: #3d4759;
`;

export const CompetitorCardValue = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 24px;
  font-weight: 600;
  color: #1a202c;
`;

export const CompetitorCardTrend = styled.div`
  font-size: 14px;
  color: #6a7185;
  margin-top: 4px;
`;

export const LowPerformersAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f4f5fb;
  color: #1976d2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  font-family: "San Francisco", sans-serif;
`;

export const LowPerformersTableCard = styled.div`
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
  padding: 24px;
  width: 100%;
  margin-top: 24px;
`;

export const LowPerformersTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
`;

export const LowPerformersTableHead = styled.thead`
  background: #f4f5fb;
`;

export const LowPerformersTableHeaderCell = styled.th`
  font-family: "San Francisco", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #3d4759;
  padding: 12px 16px;
  text-align: left;
`;

export const LowPerformersTableBody = styled.tbody``;

export const LowPerformersTableRow = styled.tr`
  border-bottom: 1px solid #e2e8f0;
`;

export const LowPerformersTableCell = styled.td`
  font-family: "San Francisco", sans-serif;
  font-size: 14px;
  color: #3d4759;
  padding: 12px 16px;
  vertical-align: middle;
`;

export const BreakdownChartDescription = styled.div`
  font-size: 14px;
  color: #6a7185;
  margin-bottom: 8px;
  font-family: "San Francisco", sans-serif;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

export const HomeButtonLink = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const HomeButtomText = styled.div`
  color: #283593;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const Title = styled.h1`
  font-size: 1.25rem;
  font-weight: 600;
  color: #101828;
`;

export const Arrow = styled.div`
  display: initial;
  position: absolute;
  top: 75%;
  right: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const Link = styled.a`
  color: #303f9f;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
`;

export const InfoTitle = styled.h4`
  font-weight: 600;
  font-size: 0.9rem;
  color: #3d4759;
`;

export const BetaText = styled.p`
  color: #3d5afe;
  font-size: 0.9rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.2rem;
  cursor: pointer;
  position: relative;
`;

export const InfoContainer = styled.div`
  display: initial;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 100%;
  left: -9rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  cursor: default;
  background-color: #ffffff;
`;

export const LeftWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
