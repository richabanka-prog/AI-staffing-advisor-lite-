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