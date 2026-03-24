import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../../../constants/AppConstants";

export const PieChartWithLegendsWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
  border-radius: 1rem;
`;
export const Header = styled.div`
  width: 100%;
  display: flex;
  -webkit-box-pack: justify;
  gap: 1rem;
  align-items: center;
  padding-right: 0.7rem;
  justify-content: space-between;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      margin-bottom: 0.5rem;
    `}
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  align-items: center;
  gap: 1rem;
  justify-content: center;
  flex: ${(props) => (props.orientation === "horizontal" ? "1" : "1 1 auto")};
  height: 100%;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      gap: 0;
    `}
`;
export const ChartContainer = styled.div``;
export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: ${(props) => (props.orientation === "horizontal" ? "initial" : "1 1 auto")};
  height: 100%;
  max-height: 10rem;
  overflow-y: auto;
  justify-content: ${(props) =>
    props.orientation === "horizontal"
      ? props.length >= 5
        ? "flex-start"
        : "center"
      : "flex-start"};
  align-items: flex-start;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;
export const Label = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;

export const IconContainer = styled.div`
  position: relative;
  overflow: visible;
  display: flex;
`;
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

export const StatContainer = styled.div``;

export const StatValue = styled.div`
  color: var(--gray-text-04, #3d4759);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.75rem;
`;

export const StatLabel = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.8rem;
  font-weight: 400;
  line-height: normal;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const DetailedInsightsContainer = styled.div`
  position: relative;
`;

export const ViewMoreInfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  bottom: 1.5rem;
  right: 1rem;
  width: 15rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  background-color: #ffffff;
`;

export const ViewMoreArrow = styled.div`
  position: absolute;
  bottom: 1rem;
  right: 2rem;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
`;
