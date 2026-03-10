import styled from "styled-components";
import { Text } from "../../../components/common/Title/styles";

export const FunnelWidgetContainer = styled.div`
  background: #ffffff;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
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
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  /* margin-bottom: ${(props) => (props.isNormalWidget ? "1rem" : "0")}; */
  margin-top: ${(props) => (props.isNormalWidget ? "1rem" : "0")};
  overflow: auto;
  `;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  -webkit-box-align: center;
  padding: 1rem;
  padding-bottom: 0;
  flex: 1 1 0%;
  gap: 0.3rem;
  border-right: 1px solid #cbd5e0;
  text-align: left;
  &:last-child {
    border-right: 0px solid rgb(226, 232, 240);
  }

  ${Text} {
    text-transform: lowercase;

    &::first-letter {
      text-transform: uppercase;
    }
  }
`;
export const ValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;
export const DiffContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.1rem;
`;
export const DiffValueContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;
export const Value = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: #252f3f;
  width: max-content;
  word-break: break-all;
`;
export const Drop = styled.span`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6b7280;
  word-break: break-all;
`;
export const Diff = styled.span`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6a7185;
  word-break: break-all;
`;
