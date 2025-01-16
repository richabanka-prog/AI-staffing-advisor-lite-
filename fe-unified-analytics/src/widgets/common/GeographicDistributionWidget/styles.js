import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const GeographicDistributionContainer = styled.div`
  background: #ffffff;
  position: relative;
  padding: 0.8rem 1rem;
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1rem"};
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;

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

export const ContentContainer = styled.div`
  display: flex;
  /* flex: 1; */
  align-items: center;
  /* justify-content: center; */
`;

export const ChartContainer = styled.div`
`;

export const Banner = styled.div`
  background: #E8EAF6;
  border-radius: 0.5rem;
  padding: 4px 12px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  align-self: stretch;
  color: #6B7280;
  font-size: 0.8rem;
  font-weight: 400;
  line-height: 30px;
  margin-top: 0.5rem;
`