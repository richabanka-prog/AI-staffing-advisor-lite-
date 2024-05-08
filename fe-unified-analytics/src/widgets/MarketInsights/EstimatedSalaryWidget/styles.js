import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const EstimatedSalaryWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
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

export const ColorAxisContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.1rem;
`;

export const ColorAxisItem = styled.div`
  height: 1rem;
  background-color: ${(props) => props.bgColor};
  flex: 1;
`;

export const Label = styled.div`
  text-align: ${(props) => props.align};
  color: #4f4f4f;
  font-size: 11px;
  font-weight: 400;
  line-height: 20px;
`;

export const ColorAxisMainContainer = styled.div`
  width: 12rem;
  margin-left: 3rem;
`;

export const ColorAxisLabelContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;
