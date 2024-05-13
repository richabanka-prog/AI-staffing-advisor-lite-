import styled from "styled-components";

export const HorizontalBreakupWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: space-between;
  padding: 0.8rem 1rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: calc(100vh - 20px);
  box-sizing: border-box;
  flex-direction: column;
  justify-content: space-between;
`;
export const Header = styled.div``;
export const Description = styled.p`
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-height: 1.25rem;
`;
