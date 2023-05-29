import styled from 'styled-components'

export const FilterWidgetContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
  /* border: 1px solid rgb(226, 232, 240); */
  /* padding: 1rem 0.6rem; */
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  padding: 1.2rem;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
  border-bottom: 0.5px solid #E0E0E0;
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
  padding: 1.2rem;
  border-bottom: 0.5px solid #E0E0E0;
`;
export const GroupTitle = styled.div`
  color: #9FA6B2;
  font-weight: 400;
  font-size: 0.9rem;
`;
export const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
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
