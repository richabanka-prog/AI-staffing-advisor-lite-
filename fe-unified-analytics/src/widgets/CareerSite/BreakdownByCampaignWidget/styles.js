import styled, { css } from "styled-components";
import { PieChartWithLegendsWidgetContainer } from "../../common/PiechartWithLegendsWidget/styles";
import { TabContainer, Option } from "../../../components/common/Tab/styles";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { StatValue } from "../../common/StatWithColumnChartWidget/styles";

export const BreakdownByCampaignWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  flex: 1;
  height: 100%;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      gap: 0.8rem;
    `}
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

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      width: 100%;
    `}
`
export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: none;
    `}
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

  ${TabContainer} {
    display: none;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;

      ${TabContainer} {
        display: flex;
        overflow-x: auto;
      }

      ${Option} {
        padding: 0.3rem 0.5rem;
        white-space: nowrap;

        &:hover {
          background-color: #FFFFFF;
        }
      }
      ${StatValue} {
        font-size: 1.3rem;
      }
    `}
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
