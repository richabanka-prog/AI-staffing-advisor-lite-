import styled from "styled-components";

export const DropdownContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const ItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: auto;
  max-height: 10rem;
  overflow-y: scroll;
  padding-right: 0.6rem;

  &::-webkit-scrollbar {
    width: 0.3rem;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #cbd5e0;
  }
`;
export const Title = styled.p`
  font-size: 0.9rem;
  font-weight: 600;
  color: #1a202c;
`;
export const Item = styled.div`
  font-size: 0.9rem;
  font-weight: 400;
  color: #3d4759;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const Badge = styled.div`
  background-color: #e3f2fd;
  border-radius: 40%;
  padding: 0.1rem 0.6rem;
  font-size: 0.7rem;
  font-weight: 400;
  color: #2196f3;
`;
