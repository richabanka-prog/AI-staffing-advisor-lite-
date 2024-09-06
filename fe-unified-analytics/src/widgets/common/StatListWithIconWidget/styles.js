import styled from "styled-components";

export const StatListWithIconWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  padding: 1rem 1.5rem;
  height: 100%;
`;
export const Header = styled.div``;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  gap: ${(props) => (props.isDescriptionRequired ? "1.5rem" : "2rem")};
  align-items: center;
  flex: 1;
  overflow-y: scroll;
`;

