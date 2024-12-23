import styled from "styled-components";

export const DropdownContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`
export const ItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 10rem;
  overflow-y: auto;
  padding-right: 0.6rem;
`
export const Title = styled.p`
  font-size: 0.9rem;
  font-weight: 600;
  color: #1A202C;
`
export const Item = styled.p`
  font-size: 0.9rem;
  font-weight: 400;
  color: #3D4759;
  display: flex;
  align-items: center;
  justify-content: space-between;
`
export const Badge = styled.div`
  background-color: #E3F2FD;
  border-radius: 40%;
  padding: 0.1rem 0.6rem;
  font-size: 0.7rem;
  font-weight: 400;
  color: #2196F3;
`