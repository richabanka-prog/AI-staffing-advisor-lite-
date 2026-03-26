import styled from "styled-components";

export const RecruiterOverloadEntityDistributionChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
`;
export const Header = styled.div`
  width: 100%;
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export const ContentContainer = styled.div`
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
export const InnerText = styled.div`
  color: #252f3f;
  font-weight: 600;
  font-size: 14px;
  font-family: "San Francisco";
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
`;
export const InnerTextLabel = styled.p`
  color: #3d4759;
  font-weight: 400;
  font-size: 12px;
  font-family: "San Francisco";
`;
