import styled from "styled-components";

export const FunnelBottleneckContainer = styled.div`
  background-color: #fff;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "2rem")};
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const Subtitle = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #718096;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
`;
export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  /* overflow: auto; */
`;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 1rem;
  padding-right: 1rem;
  flex: 1 1 0%;
  gap: 4px;
  border-right: 1px solid #eff3f8;
  text-align: left;
  position: relative;
  overflow: visible;
  /* z-index: 6; */

  &:last-child {
    border-right: none;
  }
`;
export const ValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;
export const DropContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  img {
    margin-top: 2px;
  }
`;
export const Value = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #3d5afe;
  width: max-content;
  word-break: break-all;
`;
export const OverallValue = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
  width: max-content;
  word-break: break-all;
`;
export const Drop = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
  word-break: break-all;
  width: max-content;
`;
export const ChartContainer = styled.div``;
export const LegendsContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-self: center;
  padding-top: 1rem;
`;
export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
export const LegendLabel = styled.span`
  font-size: 12px;
  line-height: 18px;
  font-weight: 400;
  color: #718096;
`;
export const Bullet = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${(props) => props.color};
`;

export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: ${(props) => (props.isFirst ? "0" : props.isLast ? "-50%" : "-25%")};
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 4;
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
