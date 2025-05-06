import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const TimeDistributionContainer = styled.div`
  background: #ffffff;
  position: relative;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const DetailedInsightsContainer = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  align-self: flex-end;
  z-index: 2;
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
  position: relative;

  .InfoIcon {
    cursor: pointer;
    width: 1.3rem;
    margin-top: 0.1rem;
  }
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
  left: 1rem;
  width: 20rem;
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
  right: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const GlobeIconContainer = styled.div`
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  .GlobeIcon {
    height: 1rem;
    width: 1rem;
  }
`;

export const GlobeIcon = styled.img`
  height: 1rem;
  width: 1rem;
`;

export const GlobeIconArrow = styled.div`
  position: absolute;
  top: 1rem;
  left: -2px;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const GlobeIconTextContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 1.6rem;
  right: -1rem;
  width: 12.1rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  background-color: #ffffff;
`;
