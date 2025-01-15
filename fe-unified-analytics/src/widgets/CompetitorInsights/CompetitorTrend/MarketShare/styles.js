import styled from "styled-components"
import { BarChartWidgetContainer } from "../../../common/BarChartWidget/styles"

export const MarketShareContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  padding: 1.5rem 0;
`
export const BarChartContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;

  ${BarChartWidgetContainer} {
    padding: 0 1rem;
  }
`
export const Description = styled.p`
  color: #3D4759;
  font-size: 0.8rem;
  font-weight: 400;
  padding-left: 1rem;
`
export const ChartContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`
export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
`
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`
export const LegendBullet = styled.div`
  height: 0.5rem;
  width: 1rem;
  border-radius: 0.5rem;
  background-color: ${props => props.color};
`
export const LegendText = styled.p`
  color: #718096;
  font-size: 0.9rem;
  font-weight: 400;
`
