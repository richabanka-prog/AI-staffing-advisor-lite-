import styled from "styled-components";

export const TooltipContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 60px;
  background-color: rgba(31, 31, 31, 0.9);
  font-family: "San Francisco";
  padding: 0.5rem;
`;
export const ItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 120px;
  height: auto;
  overflow: scroll;
  padding-right: 0.6rem;
  pointer-events: auto;
`;
export const Title = styled.p`
  font-size: 0.8rem;
  font-weight: 500;
  color: #ffffff;
`;
export const Text = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #ffffff;
`;
export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  flex: 1;
  justify-content: space-between;
`;
