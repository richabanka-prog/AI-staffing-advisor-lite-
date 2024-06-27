import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const SpendAndImpactWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  width: 100%;
  display: flex;
  -webkit-box-pack: justify;
  gap: 1rem;
  align-items: center;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      margin-bottom: 0.5rem;
    `}
`
export const IconContainer = styled.div`
  position: relative;
  overflow: visible;
`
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
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  flex: 1;
  padding: 1rem;
  justify-content: center;

`
export const SpendContainer = styled.div`
  display: flex;
  flex-direction: column;
`
export const SpendValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`
export const SpendValue = styled.h2`
  color: #1A202C;
  font-weight: 500;
  font-size: 2rem;
`
export const DescText = styled.p`
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
`
export const ImpactContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
`
export const Impact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`
export const ImpactValue = styled.h2`
  color: #252F3F;
  font-weight: 600;
  font-size: 1.5rem;
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
