import styled from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const StatsCardContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  align-self: flex-start;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;
export const Title = styled.h4`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
  width: ${(props) =>
    !!props.screenWidth && props.screenWidth < DEVICE_SIZES_PX.MOBILE
      ? "max-content"
      : "auto"};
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
  color: #3D4759;
  font-size: 1.1rem;
  font-weight: 700;
  width: ${(props) =>
    !!props.screenWidth && props.screenWidth < DEVICE_SIZES_PX.MOBILE
      ? "max-content"
      : "auto"};
`;
export const AdditionalInfo = styled.span`
  color: #3D4759;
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
  width: ${(props) =>
    !!props.screenWidth && props.screenWidth < DEVICE_SIZES_PX.MOBILE
      ? "max-content"
      : "auto"};
`;

export const TooltipText = styled.div`
  padding: 0 0.5rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: #fff;
`;