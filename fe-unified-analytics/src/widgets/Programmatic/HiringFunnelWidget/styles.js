import styled from "styled-components";

export const HiringFunnelContainer = styled.div`
  background: #ffffff;
  padding: ${props => props?.isWidgetCombined ? "0" : "1rem"};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: ${props => props?.isWidgetCombined ? "auto" : "100%"};
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const DetailedInsightsContainer = styled.div`
  position: relative;
`;
export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: ${(props) => (props.isNormalWidget ? "1rem" : "0")};
  margin-top: ${(props) => (props.isNormalWidget ? "1rem" : "0")};
  overflow: auto;
  padding-bottom: 1rem;
`;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  -webkit-box-align: center;
  padding-left: 1rem;
  padding-right: 1rem;
  flex: 1 1 0%;
  gap: 0.3rem;
  border-right: 1px solid rgb(226, 232, 240);
  text-align: left;
  &:last-child {
    border-right: 0px solid rgb(226, 232, 240);
  }
`;
export const Value = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: #252f3f;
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
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  bottom: 1.5rem;
  right: 1rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  bottom: 1rem;
  right: 2rem;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
`;

export const DropContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
`;
export const ValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const DropValue = styled.span`
  color: #6B7280;
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
`;
export const DiffContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const DiffValue = styled.span`
  color: #6B7280;
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
