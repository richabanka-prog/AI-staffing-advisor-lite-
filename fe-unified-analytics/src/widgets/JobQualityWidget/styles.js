import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

export const JobQualityContainer = styled.div`
  
`
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  padding: 0.9rem 1rem 1rem;
  box-sizing: border-box;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.TABLET &&
    css`
      display: block;
    `}
`
export const FooterContainer = styled.div`
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
  position: fixed;
  z-index: 2;
  left: 1rem;
  bottom: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.TABLET &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: 1.5rem;
    `}
`
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #475467;
`;
export const Link = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  z-index: 2;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.TABLET &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: -2rem;
    `}
`;
export const EmptyContainer = styled.div`
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
  }
`;
