import styled from "styled-components";
import {
  StatsContainer as StatsCardContainer,
  StatsCardContainer as StatsCardContainerWrapper,
} from "../../../components/common/StatsCard/styles";

export const StatListWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.4rem")};
  padding: 1rem 1.5rem;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  gap: ${(props) => (props.isDescriptionRequired ? "1.5rem" : "1.3rem")};
  align-items: ${(props) => (props.orientation === "horizontal" ? "center" : "flex-start")};
  flex: 1;
  overflow-y: scroll;
  padding-left: 1rem;

  ${StatsCardContainer} {
    gap: 0;
  }

  ${StatsCardContainerWrapper} {
    flex: 1;
    align-items: center;
    align-self: auto;
  }
`;

export const Insight = styled.p`
  font-size: 14px;
  color: #718096;
  font-weight: 400;
  align-self: flex-start;
`;
