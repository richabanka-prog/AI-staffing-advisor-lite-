import styled from "styled-components";

export const DonutChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  align-items: center;
  gap: 1rem;
  justify-content: center;
  flex: 1;
`;
export const ChartContainer = styled.div``;
export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;
export const Label = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;
export const InnerTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;
export const InnerText = styled.p`
  color: #1a202c;
  font-weight: 700;
  font-size: 1.3rem;
  font-family: "San Francisco";
  text-align: center;
`;

export const SubInnerText = styled.p`
  color: rgb(113, 128, 150);
  font-size: 12px;
  font-weight: 400;
  word-wrap: break-word;
  font-family: "San Francisco";
  text-align: center;
`;
export const CustomLegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 220px;
  overflow: auto;
`;

export const CustomLegend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const LegendContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
`;

export const CustomMarker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;

export const CustomLegendLabel = styled.div`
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
