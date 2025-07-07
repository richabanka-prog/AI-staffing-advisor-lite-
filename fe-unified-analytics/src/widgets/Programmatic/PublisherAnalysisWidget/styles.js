import styled from "styled-components";
import { DownloadContainer } from "../../../components/common/WidgetDownload/styles";

export const PublisherAnalysisContainer = styled.div`
  background: #ffffff;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  flex: 1;
  padding: 1rem 1.5rem;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  ${DownloadContainer} {
    align-self: flex-start;
  }
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: ${(props) => props.isMultiple ? "flex-start" : "center"};
  flex-direction: ${(props) => props.isMultiple ? "column" : "row"};
  gap: 1rem;
`;
export const DropdownContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
`;
export const Body = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;

  .chart-container {
    position: relative;
    z-index: 0;
  }
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const Circle = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  border-radius: 50%;
  background: transparent;
  border: 2px solid rgba(0, 0, 0, 0.1);
  pointer-events: none;

  &:before {
    content: ${(props) => `"${props.text}"`};
    position: absolute;
    left: 0;
    right: 0;
    top: -20px;
    margin: 0 auto;
    font-weight: 400;
    font-size: 0.8rem;
    color: rgba(0, 0, 0, 0.7);
    z-index: 0;
    text-align: center;
  }
`;
export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-left: 1.2rem;
`;
export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const Legend = styled.div`
  height: 0.5rem;
  width: 1rem;
  border-radius: 0.4rem;
  background: ${(props) => props.color};
  min-width: 1rem;
  max-width: 1rem;
`;
export const LegendText = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #6b7280;
`;
export const DetailedInsightsContainer = styled.a`
`;
