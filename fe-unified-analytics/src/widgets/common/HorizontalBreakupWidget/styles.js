import styled from "styled-components";

export const HorizontalBreakupWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: center;
  flex: 1;
`;
export const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (!props.hasDescription ? "1.5rem" : "4rem")};
  justify-content: flex-end;
  flex: 1;
  padding: ${(props) => (props.hasDescription ? "0" : "5rem 1rem 0 1rem")};
`;
export const Description = styled.p`
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-height: 1.25rem;
`;
