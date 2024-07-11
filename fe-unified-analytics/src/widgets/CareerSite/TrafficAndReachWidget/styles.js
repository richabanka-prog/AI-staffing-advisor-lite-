import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { TabContainer, Option } from "../../../components/common/Tab/styles";
import { Text } from "../../../components/common/Title/styles";

export const TrafficAndReachWidgetContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  padding: 0.8rem 1rem;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  flex:1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${TabContainer} {
    display: none;
  }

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
        padding: 0 1rem;
        padding-bottom: 0.4rem;

        &:hover {
          background-color: initial;
        }
      }
    `}
`
export const ContentContainer = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  flex: 1;
  padding-left: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      flex-direction: column;
      padding-left: 0;
    `}
`
export const StatsContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding-left: 1rem;
  justify-content: center;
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
  display: block;
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
