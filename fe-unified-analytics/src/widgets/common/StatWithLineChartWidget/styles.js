import { css } from "highcharts";
import styled from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const StatWithLineChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  /* height: calc(100vh - 20px); */
  justify-content: space-between;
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

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
// export const StatsContainer = styled.div`
//   display: flex;
//   gap: 0.5rem;
//   align-items: center;
//   margin-bottom: 1rem;
// `;
// export const StatText = styled.p`
//   color: #374151;
//   font-size: 1.1rem;
//   font-weight: 600;
// `;
export const ChartContainer = styled.div``;

export const ChartScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 2rem;
  padding-top: 1rem;
`;
export const ScoreText = styled.h3`
  color: #374151;
  font-weight: 700;
  font-size: 1.5rem;
`
export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;

export const LegendsContainer = styled.div`
  display: flex;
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
  height: 0.6rem;
  border-radius: 0.2rem;
`;
export const Label = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;
