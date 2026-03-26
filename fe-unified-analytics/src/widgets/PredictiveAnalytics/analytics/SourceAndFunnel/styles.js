import styled from "styled-components";
import { CheckboxContainer } from "../../../../components/common/Checkbox/styles";
import { DropdownContainer } from "../../../../components/common/DropdownWithMultiSelect/styles";
import { Box } from "../../../../components/common/Tooltip/styles";

export const HiringFunnelContainer = styled.div`
  background: #ffffff;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  /* gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")}; */
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
`;
export const WidgetsBodyContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex: 1;
`;

export const Body = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
`;
export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
`;
export const InfoValue = styled.span`
  font-size: 18px;
  font-weight: 600;
  color: #252f3f;
`;
export const Content = styled.div`
  display: flex;
  gap: 1rem;
`;
export const ChartContainer = styled.div`
  flex: 3;
`;
export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
  min-height: 300px;
  overflow-y: auto;
`;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  -webkit-box-align: center;
  padding-left: 1rem;
  padding-right: 1rem;
  flex: 1 1 0%;
  /* gap: 0.3rem; */
  /* border-bottom: 1px solid rgb(226, 232, 240); */
  text-align: left;
  &:last-child {
    border-right: none;
  }
`;
export const StatTitle = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: #374151;
`;
export const StatContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const Value = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #252f3f;
  width: max-content;
  white-space: nowrap;
`;
export const Stat = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #6b7280;
  white-space: nowrap;
  width: max-content;
`;
export const DropContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.1rem;
`;

export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  align-self: center;
  justify-self: center;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const Bullet = styled.div`
  width: 10px;
  height: 5px;
  border-radius: 4px;
  background-color: ${({ color }) => color};
`;
export const LegendText = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
`;

export const MetricsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 5rem;
`;

export const MetricHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricLabel = styled.div`
  font-weight: 500;
  font-size: 12px;
  line-height: 1.5;
  color: #3d4759;
`;

export const MetricValue = styled.div`
  font-weight: 600;
  font-size: 18px;
  line-height: 1.56;
  color: #3d4759;
`;

export const Separator = styled.div`
  height: 100%;
  background-color: #e0e0e0;
  width: 1px;
`;

export const WidgetHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  position: relative;

  ${CheckboxContainer} {
    gap: 0;
    font-size: 16px;
    font-family: "San Francisco";

    span {
      color: ${(props) => (props.funnel ? "#303F9F" : "initial")} !important;
      font-weight: 500;
    }
  }

  ${DropdownContainer} {
    z-index: 4;
  }

  ${Box} {
    .l2 {
      filter: brightness(2);
    }
  }
`;

export const DropdownLegend = styled.span`
  display: flex;
  align-items: center;
  gap: ${(props) => (props.space === "wide" ? "1rem" : "0.6rem")};

  div {
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
  .l1 {
    width: 0.8rem;
    height: 0.4rem;
    background-color: #6e78d9;
  }
  .l2 {
    width: 0.8rem;
    height: 0.1rem;
    background-color: #30388d80;
  }
`;
export const DropdownLegendContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-right: 1rem;

  ${(props) =>
    !!props.hasDownload &&
    css`
      gap: 1rem;
      margin-right: 0rem;
    `}
`;

export const DropdownLegendLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
  line-height: 20px;
`;

export const TabsContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #e0e0e0;
`;

export const IContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: 1rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 2;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  right: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;
