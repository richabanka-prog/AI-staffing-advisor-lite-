import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const HorizontalBreakupWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: space-between;
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
`;
export const Header = styled.div`
  /* position: relative; */
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: center;
  flex: 1;
`
export const Description = styled.p`
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-height: 1.25rem;
`;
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
