import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const LineChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  // height: calc(100vh - 20px);
  justify-content: space-between;
`;
export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
    `}
`;
export const ChartContainer = styled.div``;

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
`;

export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;
