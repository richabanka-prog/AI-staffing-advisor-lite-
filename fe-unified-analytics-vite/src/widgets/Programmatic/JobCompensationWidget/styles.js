import styled, { css } from "styled-components";
import { devices, DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const JobCompensationContainer = styled.div`
  background: #ffffff;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  height: 100%;
  flex: 1;
`;

export const EmptyContainer = styled.div`
  min-height: 80vh;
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
  justify-content: space-between;
  padding: 0.9rem 1rem 0rem;
  box-sizing: border-box;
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
      bottom: 0;
    `}
`;

export const Text = styled.div`
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--plain-gray-400, #9fa6b2);
  text-align: right;
  font-style: normal;
  line-height: normal;

  .span {
    color: var(--plain-gray-500, #6b7280);
    font-weight: 600;
  }
`;
