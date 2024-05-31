import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const SourceWiseContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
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
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
    `}
`;

export const LegendsContainer = styled.div`
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
  position: fixed;
  z-index: 2;
  left: 1rem;
  bottom: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: 1.5rem;
    `}
`;

export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 17px;
  box-sizing: border-box;
`;

export const Legend = styled.div`
  height: 5px;
  width: 10px;
  background: ${(props) => props.legend};
`;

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
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: -2rem;
    `}
`;
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  bottom: 1.5rem;
  right: 1rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  background-color: #ffffff;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      width: 14rem;
      left: -2rem;
      right: auto;
    `}
`;
export const Arrow = styled.div`
  position: absolute;
  bottom: 1rem;
  right: 2rem;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
`;
