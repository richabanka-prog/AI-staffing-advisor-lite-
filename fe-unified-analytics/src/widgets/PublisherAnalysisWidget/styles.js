import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

export const PublisherAnalysisContainer = styled.div`
  flex: 0.35;
  background: #ffffff;
  border-radius: 0.5rem;
  grid-area: six;
  position: relative;
`;
export const EmptyContainer = styled.div`
  flex: 0.2;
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
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 1rem 1.6rem;

  .Publisher__dropdown {
    z-index: 2;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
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
export const ChartContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  .chart-container {
    position: relative;
    z-index: 0;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    props.isViewMore &&
    css`
      margin-top: 1rem;
    `}

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    !props.isViewMore &&
    css`
      margin-top: 1rem;
    `}

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth <= DEVICE_SIZES_PX.MOBILE &&
    props.isViewMore &&
    css`
      height: auto;
    `}

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth <= DEVICE_SIZES_PX.MOBILE &&
    props.isViewMore &&
    css`
      height: auto;
    `}
`;

export const Circle = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  border-radius: 50%;
  background: transparent;
  /* mix-blend-mode: difference; */
  border: 2px solid rgba(0, 0, 0, 0.1);
  pointer-events: none;
  /* border: 1px solid #A4A4A4; */

  &:before {
    content: ${(props) => `"${props.text}"`};
    position: absolute;
    left: 0;
    right: 0;
    top: -20px;
    margin: 0 auto;
    font-weight: 400;
    font-size: 0.8rem;
    color: rgba(0, 0, 0, 0.7);
    z-index: 0;
    text-align: center;
  }
`;
export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-left: 1.2rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      flex-direction: column;
      margin-left: 0;
    `}

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    props.isViewMore &&
    css`
      gap: 0;
    `}
`;
export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const Legend = styled.div`
  height: 0.5rem;
  width: 1rem;
  border-radius: 0.4rem;
  background: ${(props) => props.color};
  min-width: 1rem;
  max-width: 1rem;
`;
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #6b7280;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      word-break: break-all;
    `}
`;
export const Link = styled.a`
  color: #283593;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  line-height: 28px;
  position: fixed;
  z-index: 2;
  bottom: 0.6rem;
  right: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: -0.6rem;
    `}
`;
