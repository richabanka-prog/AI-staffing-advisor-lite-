import styled from 'styled-components';

export const FunnelBottleneckContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px 24px;
  border: 1px solid #e0e0e0;
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;
export const Subtitle = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #252F3F;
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
  gap: 0.3rem;
  border-right: 1px solid #CBD5E0;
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
  font-size: 18px;
  font-weight: 600;
  color: #525DC2;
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
  color: #6B7280;
  word-break: break-all;
  width: max-content;
`;
export const ChartContainer = styled.div`
`;
export const LegendsContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-self: center;
  padding-top: 2rem;
`;
export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
export const LegendLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
`;
export const Bullet = styled.div` 
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => props.color};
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
  left: ${props => props.isFirst ? "0" : props.isLast ? "-50%" : "-25%"};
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