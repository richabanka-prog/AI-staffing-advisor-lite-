import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const LineChartWithProgressStatsWidgetContainer = styled.div`
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  overflow: hidden;
`;
export const Header = styled.div`
  position: relative;
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
`;
export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const ChartContainer = styled.div`
  height: 40%;
  border-radius: 0.5rem;
  border: 1px solid #EDF2F7;
`
export const ChartScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 2rem;
  padding-top: 1rem;
`;
export const ScoreText = styled.h3`
  color: #374151;
  font-weight: 700;
  font-size: 1.5rem;
`
export const ProgressBarContainer = styled.div`
  padding: 1rem 1rem 1rem 0;
  height: 50%;
  overflow-y: scroll;
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const IconContainer = styled.div`
  position: relative;
  overflow: visible;
`
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: -3.5rem;
  min-width: 12rem;
  max-width: 15rem;
  padding: 1rem 1.2rem;
  z-index: 2;
  background-color: #ffffff;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      width: 14rem;
    `}
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  left: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;
