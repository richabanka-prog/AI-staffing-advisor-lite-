import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const ApplicationFromAbandonmentRateWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  padding: 0.8rem 1rem;
  background: #FFFFFF;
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
      margin-bottom: 0.5rem;
    `}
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

export const StatContainer = styled.div``;

export const StatValue = styled.div`
  color: var(--gray-text-04, #3d4759);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.75rem;
`;

export const StatLabel = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.8rem;
  font-weight: 400;
  line-height: normal;
`;
