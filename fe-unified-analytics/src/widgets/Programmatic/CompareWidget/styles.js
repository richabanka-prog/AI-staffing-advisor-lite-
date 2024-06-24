import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const CompareContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
  padding-left: 1rem;
  padding-right: 1rem;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 40vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
    font-size: 1rem;
  }
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: ${(props) =>
    props.inViewMore && props.screenWidth < DEVICE_SIZES_PX.MOBILE
      ? "0"
      : "1.5rem"};
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 0rem 1rem;
  padding-top: ${(props) => (props.inViewMore ? "1rem" : "0.4rem")};

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      padding: 0.4rem 0rem 1rem;
    `}
`;
export const Filters = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
    `}
`;
export const Label = styled.label`
  display: flex;
  align-items: center;
  color: #4b5563;
  font-weight: 400;
  font-size: 0.8rem;
  gap: 0.5rem;

  &.normalWidget {
    position: fixed;
    bottom: 1rem;
    z-index: 2;

    ${(props) =>
      !!props.screenWidth &&
      props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
      css`
        position: static;
        margin-top: 1rem;
      `}
  }
`;
export const Legend = styled.span`
  display: flex;
  align-items: center;
  gap: ${(props) => (props.space === "wide" ? "1rem" : "0.6rem")};

  div {
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
  .l1 {
    width: 0.8rem;
    height: 0.4rem;
    background-color: #828deb;
  }
  .l2 {
    width: 0.8rem;
    height: 0.1rem;
    background-color: #202e8c;
  }
`;
export const Link = styled.a`
  color: #283593;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  line-height: 28px;
  bottom: 0.5rem;
  position: fixed;
  right: 1rem;
  z-index: 2;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: -0.4rem;
    `}
`;
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #7f7f7f;
`;

export const CompareInnerContainer = styled.div`
  display: flex;
  gap: 16px;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
    `}
`;

export const LegendContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-right: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    !!props.isViewMore &&
    css`
      margin-top: 2rem;
    `}
`;
