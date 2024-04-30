import styled from "styled-components";
import { StatsCardContainer } from "../../../components/common/StatsCard/styles";

export const TrafficAndReachWidgetContainer = styled.div`
  padding: 1.5rem;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  flex:1;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const ContentContainer = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`
export const StatsContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  ${StatsCardContainer} & {
    align-self: center;
  }
`
export const ChartContainer = styled.div`
  flex: 4;
`
