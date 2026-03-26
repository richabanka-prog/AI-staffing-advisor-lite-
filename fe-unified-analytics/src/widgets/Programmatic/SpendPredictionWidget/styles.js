import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const SpendPredictionWidgetContainer = styled.div`
  padding: 1rem 1.5rem;
  background-color: white;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Legend = styled.div`
  color: #475467;
  font-style: normal;
  font-weight: 400;
  display: flex;
  align-items: center;
  font-size: 1rem;
  width: max-content;
  word-break: break-all;
`;

export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;

  div {
    display: flex;
    align-items: center;
  }
`;

export const Legends = styled.div`
  display: flex;
  align-items: center;
`;

export const SpendLegend = styled.div`
  height: 3px;
  width: 15px;
  background-color: #202e8c;
`;
export const PredictedSpendLegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
`;
export const PredictedSpendLegend = styled.div`
  height: 4px;
  width: 4px;
  background-color: #4e4e4e;
`;

export const BudgetCapLegend = styled.div`
  height: 2px;
  width: 10px;
  background-color: #000000;
`;
