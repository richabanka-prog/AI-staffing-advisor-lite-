import styled from "styled-components";
import { PieChartWithLegendsWidgetContainer } from "../../common/PiechartWithLegendsWidget/styles";

export const BreakdownByCampaignWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  flex: 1;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;  
`
export const InfoText = styled.p`
  color: #6B7280;
  font-size: 0.9rem;
  font-weight: 500;
`
export const ContentContainer = styled.div`
  display: flex;

  ${PieChartWithLegendsWidgetContainer} {
    height: auto;
  }
`