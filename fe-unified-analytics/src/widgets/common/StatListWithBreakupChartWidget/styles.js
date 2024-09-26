import styled from "styled-components";
import { ValueText } from "../../../components/common/HorizontalBreakupChart/styles";

export const StatListBreakupChartWidgetContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #ffffff;
  flex: 1;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
`;
export const Header = styled.div``;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const StatsContiner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  ${ValueText} {
    font-size: 1.4rem;
  }
`;
export const StatTitle = styled.div`
  color: #3D4759;
  font-size: 0.9rem;
  font-weight: 400;
`;
export const StatValue = styled.div`
  color: #3D4759;
  font-size: 1.5rem;
  font-weight: 700;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
