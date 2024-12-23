import styled from "styled-components";

export const TooltipContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 10rem;
  background-color: #ffffff;
`
export const ItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: 10rem;
  max-height: 10rem;
  overflow-y: auto;
  padding-right: 0.6rem;
`
export const Title = styled.p`
  font-size: 0.8rem;
  font-weight: 500;
  color: #3D4759;
`
export const Text = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #718096;
`
export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  flex: 1;
`
