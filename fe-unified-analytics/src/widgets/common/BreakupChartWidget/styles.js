import styled from "styled-components";

export const BreakupChartWidgetContainer = styled.div`
  display: flex;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 1rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;

export const Body = styled.div`
  display : flex;
  align-items : center;
  justify-content: center;
  flex : 1;
`;