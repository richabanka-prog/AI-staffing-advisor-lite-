import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { LabelText } from "../../../components/common/GaugeChart/styles";

export const SourcingEfficiencyWidgetContainer = styled.div`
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
  padding: 1rem;
  /* align-items: center; */
  gap: 1rem;
  /* justify-content: center; */
  flex: 1;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      gap: 0;
    `}
`;
export const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`
export const ChartContainer = styled.div`
  ${LabelText} {
    width: 12rem;
    white-space: break-spaces;
    text-align: center;
  }
`;
export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  align-self: center;
`
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`
export const LegendBullet = styled.div`
  height: 0.5rem;
  width: 1rem;
  border-radius: 0.5rem;
  background-color: ${props => props.color};
`
export const LegendText = styled.p`
  color: #718096;
  font-size: 0.9rem;
  font-weight: 400;
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const Banner = styled.div`
  background: #EFF3F8;
  border-radius: 0.4rem;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #718096;
  font-size: 0.8rem;
  font-weight: 400;
`
export const ChartTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
`
export const ChartLabel = styled.p`
  color: #718096;
  font-size: 0.8rem;
  font-weight: 400;
  font-family: "San Francisco";
  text-align: center;
`
export const ChartValue = styled.p`
  color: #374151;
  font-size: 1.5rem;
  font-weight: 800;
  font-family: "San Francisco";
  text-align: center;
`
