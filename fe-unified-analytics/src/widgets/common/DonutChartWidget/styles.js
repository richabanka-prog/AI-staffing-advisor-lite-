import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const DonutChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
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
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: ${props => props.orientation === "horizontal" ? "row" : "column"};
  align-items: center;
  gap: 1rem;
  justify-content: center;
  flex: 1;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      gap: 0;
    `}
`;
export const ChartContainer = styled.div``;
export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;
export const Label = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const InnerText = styled.p`
  color: #1A202C;
  font-weight: 700;
  font-size: 1.3rem;
  font-family: "San Francisco";
`
