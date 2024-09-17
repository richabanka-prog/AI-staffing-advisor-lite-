import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { TabContainer, Option } from "../../../components/common/Tab/styles";
import { Text } from "../../../components/common/Title/styles";
import { ValueText } from "../../../components/common/HorizontalBreakupChart/styles";
import { ContentContainer as LineChartWithBreakupContent } from "../../common/LineChartWithBreakupWidget/styles"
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

  ${LineChartWithBreakupContent} {
    gap: 2rem;
  }

  ${LineChartWithProgressContent} {
    gap: 2rem;
  }

  ${ValueText} {
    font-size: 1.2rem;
  }
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
`;
