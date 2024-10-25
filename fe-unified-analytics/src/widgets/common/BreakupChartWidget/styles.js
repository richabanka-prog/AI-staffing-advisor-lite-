import styled from "styled-components";

export const BreakupChartWidgetContainer = styled.div`
  display: flex;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: calc(100vh - 20px);
  flex-direction: column;
  justify-content: space-between;
`;
export const Header = styled.div``;

export const ContentContainer = styled.div`
  display : flex;
  align-items : center;
  justify-content: center;
  flex : 1;
`;