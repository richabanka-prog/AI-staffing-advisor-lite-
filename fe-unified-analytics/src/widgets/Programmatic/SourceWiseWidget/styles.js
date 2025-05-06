import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const SourceWiseContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
  padding: 1rem;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const LegendsContainer = styled.div`
  display: flex;
  gap: 0.7rem;
`;
export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 17px;
  box-sizing: border-box;
`;
export const Legend = styled.div`
  height: 5px;
  width: 10px;
  background: ${(props) => props.legend};
`;
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #475467;
`;
export const DetailedInsightsContainer = styled.a`
  z-index: 2;
  position: relative;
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
