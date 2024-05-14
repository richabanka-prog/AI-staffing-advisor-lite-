import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const HiringDifficultyWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: calc(100vh - 20px);
  box-sizing: border-box;
  flex-direction: column;
  justify-content: space-between;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      .card-with-down-arrow-container {
        height: 135px;
      }
    `}
`;
export const Header = styled.div``;
export const Description = styled.p`
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-height: 1.25rem;
`;
