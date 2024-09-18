import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { TabContainer, Option } from "../../../components/common/Tab/styles";
import { Text } from "../../../components/common/Title/styles";

export const ClickApplyHireWidgetContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  padding: 0.8rem 1rem;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  /* border-bottom: 1px solid #E2E8F0; */

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;

      ${Text} {
        display: none;
      }

      ${TabContainer} {
        display: flex;
      }

      ${Option} {
        padding: 0 1rem;
        padding-bottom: 0.4rem;

        &:hover {
          background-color: initial;
        }
      }
    `}
`
export const ContentContainer = styled.div`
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
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
