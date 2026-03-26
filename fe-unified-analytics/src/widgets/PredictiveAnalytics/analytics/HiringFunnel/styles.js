import styled from "styled-components";

export const HiringFunnelContainer = styled.div`
  background: #ffffff;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  height: 100%;
  flex: 1;
  width: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
`;
export const Body = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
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
  width: 100%;
  height: 552px;
`;
export const ChartContainer = styled.div`
  width: 100%;
  height: 100%;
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
  gap: 0.2rem;
`;
