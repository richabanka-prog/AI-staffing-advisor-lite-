import styled from "styled-components";

export const DetailedInsightContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  width: 100%;
`;

export const StatsContainer = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

export const StatCard = styled.div`
  border-radius: 8px;
  border: 1px solid var(--gray-border-02, #e2e8f0);
  opacity: 0.8;
  background: #fff;
  display: flex;
  flex:1;
  padding: 16px;
  flex-direction: column;
  justify-content: center;
  align-items: start;
`;

export const DescriptionIcon = styled.img`
  margin-right: 0.25rem;
`;

export const StatTitle = styled.div`
  color:  #1a202c;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const StatValue = styled.div`
  color:  #1a202c;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  padding-top: 8px;
`;

export const StatDiff = styled.div`
  display: flex;
  align-items: center;
  padding-top: 4px;
  color:  #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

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
  width: 100%;
  border-radius: 12px;
  border: 1px solid #E2E6F1;
  background: #FFF;

  & > * {
    width: 100%;
    height: 100%;
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;

  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
  }
`;

export const SkeletonContainer = styled.div`
  width: ${(props) => props.width || "100%"};
  height: 100%;
  flex: 1;
  border-radius: 1rem;
  overflow: hidden;
  background-color: #ffffff;
`;

export const ChartContainer = styled.div`
   display: flex;
   flex:1;
   width: 100%;
`;

export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 220px;
  overflow: auto;
  padding: 0.5rem;
  min-width: 200px;
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.25rem 0;
`;

export const LegendContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
  flex: 1;
`;

export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
  flex-shrink: 0;
`;

export const Label = styled.div`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;
  line-height: 1.2;
  word-wrap: break-word;
  overflow-wrap: break-word;
`;

export const InnerText = styled.p`
  color: #1a202c;
  font-weight: 700;
  font-size: 1.3rem;
  font-family: "San Francisco";
  text-align: center;
  margin: 0;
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
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0.5rem;
  
  &:hover {
    opacity: 0.8;
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0.5rem 0;
  border-top: 1px solid #E2E6F1;
  margin-top: auto;
`;

export const Value = styled.p`
  color: #3d4759;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  margin: 0;
`;

export const Subtitle = styled.div`
  color: #718096;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
  margin: 0;
`;