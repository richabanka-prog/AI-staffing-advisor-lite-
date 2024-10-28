import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const TalentPoolTrendWidgetContainer = styled.div`
  padding: 0.8rem 1rem;
  background-color: white;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  flex: 1;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  padding: 0.4rem 1rem 1rem 0;
  justify-content: space-between;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
    `}
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;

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
  font-size: 1rem;
  gap: 0.5rem;
`;

export const Legend = styled.span`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  width: max-content;

  div {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .l1 {
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background-color: #249e97;

    ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
        margin-left: 0;
        width: 0.8rem;
      `}
  }

  .l2 {
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background-color: #3e5193;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;

      div {
        gap: 0.5rem;
      }
    `}
`;

export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const Link = styled.a`
  color: #283593;
  font-size: 1.2rem;
  cursor: pointer;
`;

export const Text = styled.span`
  font-size: 1.2rem;
  font-weight: 500;
  color: #252f3f;
`;

export const DateRangeString = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;
`;

export const PeriodFilterString = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      width: fit-content;
    `}
`;

export const ContentContainer = styled.div`
  /* display: flex;
  align-items: center; */
  /* justify-content: center; */
  flex: 1;
`;
export const ChartContainer = styled.div`
  /* display: flex;
  align-items: center; */
`