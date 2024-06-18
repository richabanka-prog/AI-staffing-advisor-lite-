import styled from "styled-components";

export const StatListWithChartWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0.8rem 1rem;
  height: 100%;
`;
export const Header = styled.div``;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: space-between;
  height: 100%;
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
  overflow-y: scroll;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
