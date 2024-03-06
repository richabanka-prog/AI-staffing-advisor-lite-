import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

export const SpendTrendsWidgetContainer = styled.div`
  padding: 0rem 1.5rem 0.4rem 0.4rem;
  background-color: white;
  /* border: 1px solid rgb(226, 232, 240); */
  border-radius: 0.5rem;
`;
export const SpendTrendsHeaderTitle = styled.p`
  font-style: normal;
  font-weight: 500;
  font-size: 1rem;
  line-height: 2rem;
  color: #374151;
  padding-left: 0.6rem;
`;

export const SpendTrendsHeaderContainer = styled.div`
  padding-top: 4px;
  padding-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      margin-bottom: 0rem;
    `}
`;

export const Icon = styled.div`
  padding-bottom: 0.33rem;
`;

export const SpendTrendsHeaderLegend = styled.div`
  color: #475467;
  font-style: normal;
  font-weight: 400;
  display: flex;
  align-items: center;
  font-size: 1rem;
   width: max-content;
  word-break: break-all;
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

export const LegendsContainer = styled.div`
  display: flex;
  margin-right: 1.3rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      margin-right: 0;
      width: 100%;
      overflow: scroll;
    `}
`;

export const SpendTrendsHeaderLegendTitle = styled.span`
  word-break: break-all;
  width: max-content;
`;
