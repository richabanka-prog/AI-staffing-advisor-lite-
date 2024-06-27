import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const StatWithColumnChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  height: 100%;
  flex: 1;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      gap: 0.8rem;
      padding: 0 1rem 1rem 1rem;
    `}
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  padding: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      gap: 0;
    `}
`
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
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

`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
