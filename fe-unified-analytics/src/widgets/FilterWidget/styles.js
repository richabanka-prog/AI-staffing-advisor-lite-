import styled from 'styled-components'

export const FilterWidgetContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
  height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.2rem 0;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
  gap: 0.8rem;

  span {
    padding-left: 1.2rem;
  }
`;
export const Selection = styled.div`
  background-color: #E2E8F0;
  align-items: center;
  padding: 0.2rem 1.2rem;
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  border: 1px solid #E2E8F0;
`;
export const GroupContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0.9rem 1.2rem;
`;
export const GroupTitle = styled.div`
  color: #9FA6B2;
  font-weight: 400;
  font-size: 0.9rem;
`;
export const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;
export const Option = styled.div`
  display: flex;
  gap: 0.7rem;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
`;
export const Input = styled.input`
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
`;
export const Footer = styled.div`
  padding: 0.7rem 0 1.3rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  border-top: 0.5px solid #E0E0E0;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const Body = styled.div`
  overflow-y: scroll;
  max-height: 80vh;
`;