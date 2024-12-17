import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { TabContainer, Option } from "../../../components/common/Tab/styles";
import { Text } from "../../../components/common/Title/styles";
import { ValueText } from "../../../components/common/HorizontalBreakupChart/styles";
import { ContentContainer as LineChartWithBreakupContent, Header as LineChartWithBreakupHeader, BreakupChartContainer, ChartContainer } from "../../common/LineChartWithBreakupWidget/styles"
import { ContentContainer as LineChartWithProgressContent } from "../../common/LineChartWithProgressStatsWidget/styles"

export const VisitorsEngagementWidgetContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  padding: 0 1rem;
  gap: ${props => props.isEmpty ? "0" : "1rem"};
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid #EDF2F7;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;

      ${Text} {
        display: none;
      }

      ${TabContainer} {
        display: flex;
      }

      ${Option} {
        padding: 0.5rem 1rem;

        &:hover {
          background-color: initial;
        }
      }
    `}
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
  justify-content: center;
  gap: 1rem;

  ${LineChartWithBreakupHeader} {
    display: none;
  }

  ${LineChartWithBreakupContent} {
    gap: 1.5rem;
  }

  ${BreakupChartContainer} {
    padding: 0;
  }
  ${ChartContainer} {
    height: 53%;
  }

  ${LineChartWithProgressContent} {
    gap: 1.5rem;
  }

  ${ValueText} {
    font-size: 1.2rem;
  }
`
