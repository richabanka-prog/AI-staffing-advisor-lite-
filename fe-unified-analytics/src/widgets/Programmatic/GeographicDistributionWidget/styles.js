import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const GeographicDistributionContainer = styled.div`
  background: #ffffff;
  position: relative;
  padding: 0px 1rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  flex: 1;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 22rem;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
    font-size: 1rem;
  }
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.4rem 0rem 0rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      margin-bottom: 0.5rem;
    `}

  .Demographic__label {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0.5rem 1rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 4px;

    ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
        width: 100%;
        display: block;
        text-align: center;
      `}
  }
`;
export const TitleContainer = styled.div`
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
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #7f7f7f;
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
      bottom: 0.5rem;
    `}
`;
export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-left: 0.5rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      margin-top: 1rem;
      display: block;
      margin-left: 0;
    `}
`;
export const CountryFilterContainer = styled.div`
  padding: 1rem;
  margin-right: 1rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const CheckNoLocationTextContainer = styled.div`
  border-radius: 0.5rem;
  background: #f4f5fb;
  padding-left: 0.5rem;
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

export const CheckNoLocationText = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.875rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 2rem;
`
export const ChartContainer = styled.div``;
