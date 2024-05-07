import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const SupplyDemandWidgetContainer = styled.div`
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  display: flex;
  padding-top: 0;

  ${(props) =>
    !!props.screenWidth && props.screenWidth < DEVICE_SIZES_PX.MOBILE && css``}
`;
export const Header = styled.div``;
export const ContentContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  justify-content: center;
  flex: 1;
`;
export const StatText = styled.p`
  color: #374151;
  font-size: 1.1rem;
  font-weight: 600;
`;
export const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
  flex: 3;
  overflow-x: hidden;
`;
export const Label = styled.label`
  display: flex;
  align-items: center;
  color: #4b5563;
  font-weight: 400;
  font-size: 0.8rem;
  gap: 0.5rem;
`;
