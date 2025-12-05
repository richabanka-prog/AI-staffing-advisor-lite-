import styled from "styled-components";

export const PieChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
`;

export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export const ChartsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  height: 100%;
`;

export const PieChartSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: ${(props) => props.orientation === "vertical" ? "column" : "row"};
  gap: ${(props) => props.orientation === "vertical" ? "0.5rem" : "1rem"};
`;

export const LineChartSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const PieChartTitle = styled.h3`
  font-size: 18px;
  font-weight: 500;
  color: #2c3e50;
  margin: 0;
  padding: 0;
`;

export const InnerText = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  text-align: center;
  line-height: 24px;
`;

export const SubInnerText = styled.div`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-wrap: break-word;
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 220px;
  overflow: auto;
`;

export const LegendContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
`;

export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;

export const Label = styled.div`
  color: #3d4759;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-wrap: break-word;
`;

export const Value = styled.div`
  color: #3d4759;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  word-wrap: break-word;
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const DetailedInsightsContainer = styled.div`
  position: relative;
`;
