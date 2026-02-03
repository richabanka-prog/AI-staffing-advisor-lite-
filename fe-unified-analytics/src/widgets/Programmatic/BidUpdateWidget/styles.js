import styled from "styled-components";

export const BidUpdateWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow: auto;
  height: 100%;
  flex: 1;
  padding: 1rem;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 200px;
  align-items: center;
`;

export const StatRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
`;

export const StatLabel = styled.div`
  font-style: normal;
  font-weight: 400;
  font-size: 0.9rem;
  color: #6b7280;
  flex: 1;

  svg {
    color: #6b7280;
    width: 16px;
    height: 16px;
  }
`;

export const StatValue = styled.div`
  font-weight: 600;
  font-size: 0.9rem;
  color: #252f3f;
  white-space: nowrap;
`;

export const CurrentCPAContainer = styled.div`
  /* text-align: left; */
  padding: 0.5rem 0;
  max-width: 200px;
  display: flex;
  flex-direction: column;
`;

export const CurrentCPALabel = styled.div`
  font-style: normal;
  font-weight: 400;
  font-size: 0.9rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
`;

export const CurrentCPAValue = styled.div`
  font-weight: 700;
  font-size: 1.8rem;
  line-height: 2rem;
  color: #1f2937;
`;

export const ChartContainer = styled.div`
  min-height: 200px;
  margin: 0.5rem 0;
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center; /* Changed from flex-start to center */
  gap: 1rem;

  /* Ensure chart container takes remaining space */
  > :last-child {
    flex: 1;
    min-width: 0;

    /* Make Highcharts responsive */
    .highcharts-container {
      width: 100% !important;
    }
  }
`;

export const ApplicationsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: 0.5rem;
`;

export const ApplicationsLabel = styled.div`
  font-weight: 400;
  font-size: 14px;
  color: #7f7f7f;
`;

export const ApplicationsChange = styled.div`
  color: #2940b8;
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
  word-wrap: break-word;

  span {
    margin-left: 4px;
    color: #2940b8;
    font-size: 12px;
    font-weight: 600;
    line-height: 20px;
    word-wrap: break-word;
  }
`;

export const ApplicationsProgress = styled.div`
  color: #464646;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  word-wrap: break-word;
`;
