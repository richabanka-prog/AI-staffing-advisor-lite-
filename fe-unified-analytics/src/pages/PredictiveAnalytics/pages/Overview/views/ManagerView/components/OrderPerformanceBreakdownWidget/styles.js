import styled from "styled-components";

export const WidgetContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${({ $isEmpty }) => ($isEmpty ? "0" : "1rem")};
  flex: 1;
  width: 100%;
  height: 100%;
  font-family: "San Francisco", sans-serif;
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
  flex-wrap: wrap;
  min-width: 0;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

export const TitleRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.4;
`;

export const Subtitle = styled.div`
  font-size: 12px;
  color: #64748b;
  line-height: 1.4;
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const AnalyticsLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #303f9f;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  white-space: nowrap;
  padding: 4px 6px;
  border-radius: 4px;

  &:hover {
    background: #eef2ff;
  }
`;

export const ChartContainer = styled.div`
  width: 100%;
  max-height: 400px;
  overflow-y: auto;
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding-top: 4px;
`;

export const GradientLegend = styled.div`
  background: linear-gradient(
    90deg,
    #e8eaf6 0%,
    #c5cae9 25%,
    #9fa8da 50%,
    #7986cb 75%,
    #5c6bc0 100%
  );
  color: #1a202c;
  font-size: 12px;
  font-weight: 500;
  border-radius: 4px;
  padding: 6px 14px;
`;
