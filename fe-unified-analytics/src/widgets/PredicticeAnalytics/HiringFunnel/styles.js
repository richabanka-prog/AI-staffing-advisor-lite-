import styled from "styled-components";

export const HiringFunnelContainer = styled.div`
  background: #ffffff;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  height: 300px;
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
  border-right: 1px solid rgb(226, 232, 240);
  text-align: left;
  &:last-child {
    border-right: 0px solid rgb(226, 232, 240);
  }
`;
export const StatTitle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;
export const Value = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #252F3F;
  width: max-content;
  word-break: break-all;
`;
export const Stat = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #7f7f7f;
  word-break: break-all;
  width: max-content;
`;