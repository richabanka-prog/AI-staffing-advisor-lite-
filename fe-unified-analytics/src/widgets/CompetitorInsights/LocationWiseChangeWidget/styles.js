import styled, { css } from "styled-components";
import { DropdownContainer, Button } from "../../../components/common/Dropdown/styles";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const LocationWiseChangeWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      flex-direction: column;
      align-items: flex-start;

      ${Dropdowns} {
        flex-direction: column;
        align-self: stretch;
      }
    `
  }
`
export const Dropdowns = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${DropdownContainer} {
    z-index: 5;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      padding: 0;
      gap: 1rem;
      flex-direction: column;

      ${DropdownContainer} {
        width: 100%;
      }
      ${Button} {
        width: 100%;
      }
      ${DropdownContainer}:last-child {
        z-index: initial;
      }
  `}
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
