import styled from "styled-components";

export const WrapperContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 1px solid #e2e8f0;
  flex: 1;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
`;

export const HeaderSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid #e2e8f0;
  width: 100%;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
`;

export const HeaderTitle = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: #1a202c;
`;

export const HeaderRight = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;

  & span {
    color: #303f9f;
    font-size: 14px;
    font-weight: 500;
  }
`;

export const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0 24px 24px;
`;

export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 1rem;
  padding-right: 1rem;
  flex: 1 1 0%;
  gap: 4px;
  border-right: 1px solid #cbd5e0;
  text-align: left;
  min-width: 0;

  &:last-child {
    border-right: none;
  }
`;

export const ValueContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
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
  color: #1a202c;
`;

export const Drop = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
`;

export const ChartContainer = styled.div`
  width: 100%;
  max-height: 280px;
  overflow: hidden;
`;
