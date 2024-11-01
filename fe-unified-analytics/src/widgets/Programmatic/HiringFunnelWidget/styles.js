import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { Text } from "../../../components/common/Title/styles"

export const HiringFunnelContainer = styled.div`
  background: #ffffff;
  padding: 0rem;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  height: 100%;
  flex: 1;
  /* overflow: auto; */
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const HeaderContainer = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  justify-content: space-between;
  padding: 0.8rem 1rem 0.8rem;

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
    `}
`;
export const Link = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  position: fixed;
  z-index: 2;
  bottom: 0.8rem;
  right: 1rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      left: 50%;
      transform: translate(-50%, -50%);
      right: 50%;
      width: max-content;
      bottom: 0.3rem;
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
  border-right: 1px solid rgb(226, 232, 240);
  text-align: left;
  &:last-child {
    border-right: 0px solid rgb(226, 232, 240);
  }

  ${Text} {
    max-width: 110px;
    text-overflow: ellipsis;
    word-break: initial;
    width: auto;
  }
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
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  bottom: 1.5rem;
  right: 1rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  background-color: #ffffff;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      width: 14rem;
      left: -2rem;
      right: auto;
    `}
`;
export const Arrow = styled.div`
  position: absolute;
  bottom: 1rem;
  right: 2rem;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
`;
