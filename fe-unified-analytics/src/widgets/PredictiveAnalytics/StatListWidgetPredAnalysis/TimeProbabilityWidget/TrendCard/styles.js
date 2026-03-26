import styled from "styled-components";

export const TrendCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: strech;
  padding: 0;
  width: 100%;
  padding-top: 16px;
  padding-bottom: 16px;
`;

export const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  gap: 4px;
  // flex: 1;
`;
export const RightSection = styled.div`
  display: flex;
  // align-items: center;
  width: 100%;
  // justify-content: flex-end;
  flex-shrink: 0;
`;

export const Subheading = styled.h4`
  width: 100%;
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 1.6;
  font-family: "San Francisco", sans-serif;
`;

export const ValueRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Value = styled.h2`
  color: #3d4759;
  width: 100%;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  line-height: 1.4;
  font-family: "San Francisco", sans-serif;
`;

export const ChangeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const ChangeText = styled.span`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  font-family: "San Francisco", sans-serif;
`;

export const ChartWrapper = styled.div`
  width: 100%;
  height: 86px;
  .highcharts-container {
    overflow: visible !important;
  }
`;
