import styled from "styled-components";
import { TextContainer } from "../InfoPopup/styles";
import { Text as EmptyText } from "../EmptyText/styles";

export const StatsCardContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  align-self: flex-start;
  overflow: visible;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  ${EmptyText} {
    color: #9fa6b2;
    font-size: 0.8rem;
    font-weight: 500;
    width: max-content;
  }
`;
export const Title = styled.h4`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
  /* text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  } */
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  ${TextContainer} {
    right: -3rem;
    left: auto;
  }
`;
export const ValueLabelContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const LabelContainer = styled.div`
  display: flex;
  background-color: #e8eaf6;
  padding: 0.4rem 0.8rem;
  border-radius: 0.8rem;
`;
export const LabelText = styled.div`
  color: #303f9f;
  font-size: 0.7rem;
  font-weight: 600;
`;
export const Value = styled.h2`
  color: #3d4759;
  font-size: 1.1rem;
  font-weight: 700;
  /* text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  } */
`;
export const AdditionalInfo = styled.span`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;
  margin-left: 0.5rem;
`;
export const Description = styled.h4`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
  display: flex;
  align-items: center;
`;

export const TooltipText = styled.div`
  padding: 0 0.5rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: #fff;
`;

export const InfoContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
`;

export const InfoTextContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.75rem;
  line-height: 1.25rem;
  position: absolute;
  top: 1.5rem;
  left: 0rem;
  width: 16rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  z-index: 15;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  ${(props) => !!props.screenWidth && props.screenWidth < DEVICE_SIZES_PX.MOBILE && "width: 12rem;"}
`;

export const InfoArrow = styled.div`
  position: absolute;
  top: 1.2rem;
  left: 0.5rem;
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 8px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const SubMetricValue = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #373f50;
  line-height: 20px;
`;

export const ValueContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
