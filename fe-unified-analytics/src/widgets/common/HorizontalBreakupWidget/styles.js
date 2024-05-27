import styled from "styled-components";

export const HorizontalBreakupWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: space-between;
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
`;
export const Header = styled.div``;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  justify-content: center;
  flex: 1;
`
export const Description = styled.p`
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-height: 1.25rem;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
