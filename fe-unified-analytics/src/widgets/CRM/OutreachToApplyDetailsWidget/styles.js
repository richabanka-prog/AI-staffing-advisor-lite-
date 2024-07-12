import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const OutreachToApplyDetailsWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      flex-direction: column;
      gap: 0;
      align-items: start;
    `}
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  justify-content: center;
`;
export const LabelWithValueContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.vertical ? "column" : "row")};
  align-items: ${(props) => (props.vertical ? "flex-start" : "center")};
  gap: 0.2rem;
`;
export const LabelText = styled.p`
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--Plain-Gray-700, #374151);
  line-height: 20px; /* 142.857% */
`;
export const LabelTextPercentage = styled.p`
  font-size: 0.9rem;
  color: var(--Plain-Gray-700, #374151);
  font-weight: 600;
  line-height: 20px;
`;
export const LabelTextValue = styled.p`
  font-size: 0.9rem;
  color: var(--Plain-Gray-700, #374151);
  font-weight: 400;
  line-height: 20px; /* 142.857% */
`;
export const ValueText = styled.p`
  font-size: 1.2rem;
  color: var(--Cool-Gray-800, #2d3748);
  font-weight: 600;
  line-height: 30px;
`;
export const StatsWithIconContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

export const StatsGroupContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 3rem;
  padding: 1.5rem 0;
  border-top: 1px solid #e2e8f0;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      overflow-x: scroll;
    `}
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const ContentTitleText = styled.p`
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--Cool-Gray-900, #1a202c);
  line-height: 20px; /* 142.857% */
`;
export const ContentValueText = styled.p`
  font-size: 1.2rem;
  color: var(--Cool-Gray-800, #2d3748);
  font-weight: 600;
  line-height: 30px;
`;

export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DiffFromLastMonthContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

export const DiffFromLastMonthText = styled.span`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.8rem;
  font-weight: 400;
  line-height: normal;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      word-break: break-all;
      width: max-content;
    `}
`;
export const DiffProgressBarContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;
