import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const EstimatedSalaryWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  padding-top: 0;

  ${(props) =>
    !!props.screenWidth && props.screenWidth < DEVICE_SIZES_PX.MOBILE && css``}
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const Subtitle = styled.p`
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 400;
`;
