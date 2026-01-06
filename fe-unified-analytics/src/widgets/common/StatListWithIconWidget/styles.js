import styled from "styled-components";
import { StatsContainer as StatsCardContainer } from "../../../components/common/StatsCard/styles";

export const StatListWithIconWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1.4rem"};
  padding: 1rem 1.5rem;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  gap: ${(props) => (props.isDescriptionRequired ? "1.5rem" : "1.3rem")};
  align-items: center;
  flex: 1;
  overflow-y: scroll;

  ${StatsCardContainer} {
    gap: 0.2rem;
  }
`;

