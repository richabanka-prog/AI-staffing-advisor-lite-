import styled from "styled-components";
import { ValueText } from "../../../components/common/HorizontalBreakupChart/styles";

export const StatListBreakupChartWidgetContainer = styled.div`
  display: flex;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 1rem 1.5rem;
  background: #ffffff;
  flex: 1;
  height: 100%;
  flex-direction: column;
  border-radius: 1rem;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ContentContainer = styled.div`
  display: flex;
  width: 100%;
  flex-direction: ${props => props.orientation === "horizontal" ? "row" : "column"};
  gap: 1rem;
  padding: 0 2rem;
`;
export const StatsContiner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;

  ${ValueText} {
    font-size: 1.4rem;
  }
`;
export const StatTitle = styled.div`
 color: #3D4759;
 font-size: 14px;
 font-weight: 400;
 line-height: 2rem;
 word-wrap: break-word;
`;
export const StatValue = styled.div`
 color: #3D4759;
 font-size: 24px;
 font-weight: 700;
 line-height: 36px;
 word-wrap: break-word;
`;
