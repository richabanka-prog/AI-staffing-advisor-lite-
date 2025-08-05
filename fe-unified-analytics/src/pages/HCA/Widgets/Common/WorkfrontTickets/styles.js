import styled, { css } from "styled-components";

export const CampaignOverviewWidgetContainer = styled.div`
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

export const DropdownContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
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
export const InnerText = styled.p`
  color: #1a202c;
  font-weight: 700;
  font-size: 1.3rem;
  font-family: "San Francisco";
  text-align: center;
`;

export const SubInnerText = styled.div`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  white-space: normal;
  word-wrap: break-word;
  overflow-wrap: break-word;
  text-align: center;
  max-width: 100px;
  line-height: 1.2;
`;

export const DetailedInsightsContainer = styled.div`
  position: relative;
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

export const Value = styled.p`
  color: #3d4759;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
`;

export const Subtitle = styled.div`
  color: #718096;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px; /* 150% */
`;
