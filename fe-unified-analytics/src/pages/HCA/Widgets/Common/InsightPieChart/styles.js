import styled, { css } from "styled-components";

export const WidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  align-items: center;
  gap: 2.5rem;
  justify-content: center;
  flex: 1;
`;

export const ChartContainer = styled.div``;

export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 220px;
  overflow: auto;
  max-width: 200px;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const LegendContent = styled.div`
  display: flex;
  align-items: center;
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
  font-size: 0.9rem;
  font-weight: 400;
`;

export const Value = styled.p`
  color: #3d4759;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
`;

export const SubtitleContainer = styled.div`
  border-radius: 8px;
  border: 1px solid #1976d2;
  background: #f3f5ff;
  display: flex;
  padding: 16px;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  flex-shrink: 1;
  align-self: stretch;
`;

export const SubtitleHeading = styled.div`
  overflow: hidden;
  color: #e53935;
  text-overflow: ellipsis;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`;

export const SubtitleText = styled.div`
  color: #6b7280;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const Subtitle = styled.div`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
`;

export const InnerText = styled.p`
  color: #1a202c;
  font-weight: 700;
  font-size: 1.3rem;
  font-family: "San Francisco";
  text-align: center;
`;

export const SubInnerText = styled.p`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  white-space: nowrap;
  text-align: center;
`;
