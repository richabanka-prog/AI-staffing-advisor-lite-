import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const HiringDifficultyBreakdownWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  flex: 1;
`;

export const Header = styled.div``;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  gap: 2rem;
  align-items: center;
  justify-content: space-between;
  overflow-x: scroll;
  padding: 0 2rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      padding-bottom: 1rem;
    `}
`;

export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
