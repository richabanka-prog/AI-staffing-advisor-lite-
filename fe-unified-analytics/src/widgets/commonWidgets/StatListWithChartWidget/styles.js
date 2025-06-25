import styled from "styled-components";

export const StatListWithChartWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  padding: 1rem;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: space-between;
  height: 100%;
  overflow-y: scroll;
`
export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  gap: ${(props) => (props.isDescriptionRequired ? "1rem" : "2rem")};
  align-items: center;
  justify-content: space-between;
  flex: 1;
  height: 100%;
  overflow-y: scroll;
`;