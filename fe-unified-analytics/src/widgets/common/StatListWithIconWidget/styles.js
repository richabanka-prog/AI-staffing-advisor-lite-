import styled from "styled-components";

export const StatListWithIconWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  padding: 0.8rem 1rem;
  height: 100%;
`;
export const Header = styled.div``;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  gap: ${(props) => (props.isDescriptionRequired ? "1.5rem" : "2rem")};
  align-items: center;
  justify-content: space-between;
  flex: 1;
  overflow-y: scroll;
  padding-left: 1rem;
`;

