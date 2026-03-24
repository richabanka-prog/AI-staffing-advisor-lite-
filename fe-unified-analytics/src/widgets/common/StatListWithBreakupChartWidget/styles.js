import styled from "styled-components";
import { ValueText } from "../../../components/common/HorizontalBreakupChart/styles";

export const StatListWithBreakupChartWidgetContainer = styled.div`
  display: flex;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  flex: 1;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  gap: 1rem;
  overflow-y: auto;
  flex: 1;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;

  ${ValueText} {
    font-size: 1.4rem;
  }
`;
export const StatTitle = styled.div`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;
`;
export const StatValue = styled.div`
  color: #3d4759;
  font-size: 1.5rem;
  font-weight: 700;
`;
