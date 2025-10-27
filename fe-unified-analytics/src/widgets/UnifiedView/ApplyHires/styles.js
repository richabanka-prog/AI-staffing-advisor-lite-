import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { TabContainer, Option } from "../../../components/common/Tab/styles";
import { Text } from "../../../components/common/Title/styles";

export const ApplyHiresWidgetContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  padding: 1rem;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
`
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`
export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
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
export const ChartContainer = styled.div`
  flex: 1;
  width: 100%;
`
