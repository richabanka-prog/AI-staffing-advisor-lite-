import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const FunnelWidgetContainer = styled.div`
  background: #ffffff;
  padding: 0.8rem 1rem;
  position: relative;
  background: #ffffff;
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 100%;
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  gap: 1rem;
  align-items: center;

  ${(props) =>
    !!props.showFirstFunnelLevelCheckbox &&
    css`
      justify-content: space-between;
    `}

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.TABLET &&
    css`
      padding-bottom: 0;
    `}

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      padding-bottom: 0;
      display: block;
      margin-bottom: 0.5rem;
    `}
`;
export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: ${(props) => (props.isNormalWidget ? "1rem" : "0")};
  margin-top: ${(props) => (props.isNormalWidget ? "1rem" : "0")};

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      margin-top: 0;
      margin-bottom: 0;
      overflow-x: scroll;
    `}
`;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  -webkit-box-align: center;
  padding-left: 1rem;
  padding-right: 1rem;
  flex: 1 1 0%;
  gap: 0.3rem;

  ${(props) =>
    !!props.firstChild &&
    css`
      padding-left: 0;
    `}

  ${(props) =>
    !!props.lastChild &&
    css`
      border-right: 0;
      padding-right: 0;
    `}
`;
export const Value = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: #252f3f;
  width: max-content;
  word-break: break-all;
`;
export const Stat = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #7f7f7f;
  word-break: break-all;
  width: max-content;
`;

export const StatContainer = styled.div`
  display: flex;
  flex-direction: column;
  -webkit-box-align: center;
  flex: 1 1 0%;
  gap: 0.3rem;
  border-right: 1px solid rgb(226, 232, 240);
  text-align: left;

  &:last-child {
    border-right: 0;
  }
`;
