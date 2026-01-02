import styled from "styled-components";
import { DropdownContainer } from "../../../components/common/Dropdown/styles";

export const LocationWiseChangeWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1rem 1.5rem;
  background: #FFFFFF;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const Dropdowns = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${DropdownContainer} {
    z-index: 5;
  }
`
export const Body = styled.div`
  flex: 1;
  height: 100%;
`
export const ChartContainer = styled.div`
  .highcharts-axis-labels, .highcharts-yaxis-labels {
    z-index: 1 !important;
  }
`
export const LabelText = styled.p`
  color: ${props => props.value > 0 ? "#388E3C" : (props.value < 0 ? "#D32F2F" : "#718096")};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: ${props => props.value === 0 ? "-2.5rem" : "0"};
`
