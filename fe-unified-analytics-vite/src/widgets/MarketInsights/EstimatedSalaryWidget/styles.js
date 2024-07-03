import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const EstimatedSalaryWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: calc(100vh - 20px);
  justify-content: space-between;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      padding-bottom: 0;
    `}
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const LegendContainer = styled.div`
  display: flex;
  gap: 1.25rem;
  width: 100%;
  overflow-x: scroll;
  margin-top: 1rem;
`;

export const Marker = styled.div`
  background-color: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;
export const Label = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  line-height: 20px;
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;

export const ChartAndLegendContainer = styled.div`
  width: 100%;

  .highchart-container {
    overflow: scroll !important;
  }
`;

export const SubtitleText = styled.p`
  color: rgb(107, 114, 128);
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 400;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      overflow-x: auto;
      white-space: nowrap;
    `}
`;
