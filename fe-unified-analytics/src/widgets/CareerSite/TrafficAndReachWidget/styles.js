import styled from "styled-components";

export const TrafficAndReachWidgetContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0.8rem 1rem;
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
  flex-direction: column;
  gap: 0.4rem;
  justify-content: center;
  /* align-items: center; */
`
export const StatValue = styled.h2`
  font-size: 2rem;
  font-weight: 500;
  color: #512DA8;
`
export const StatLabel = styled.p`
  font-size: 0.8rem;
  font-weight: 500;
  color: #161E2E;
`
export const StatDescriptionContainer = styled.p`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`
export const StatDescriptionText = styled.p`
  color: #6B7280;
  font-size: 0.8rem;
  font-weight: 400;
`
export const ChartContainer = styled.div`
  flex: 4;
`
