import styled from "styled-components";

export const BarChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`
export const ContentContainer = styled.div`
  height: 100%;
  flex: 1;
`
export const ChartContainer = styled.div`

`
export const LabelText = styled.p`
 color: #3D4759;
 font-size: 12px;
 font-weight: 500;
 line-height: 18px;
 word-wrap: break-word;
`
