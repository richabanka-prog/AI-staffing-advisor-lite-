import styled from "styled-components";
import Icon from "../../../components/common/Icon";

export const HiringDifficultyBreakdownWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  padding: 1.5rem;
  flex: 1;
`
export const Header = styled.div`
`
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${props => props.orientation === "horizontal" ? "row" : "column"};
  gap: 2rem;
  align-items: center;
  justify-content: space-between;
  flex: 1;

  img {
    height: 28px;
    width: 28px;
  }
`
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`
export const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
`;

