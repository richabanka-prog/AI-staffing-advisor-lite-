import styled from "styled-components";

export const HiringDifficultyBreakdownWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1.5rem;
  border: 1px solid #E2E8F0;
  border-radius: 0.5rem;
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
`
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`
