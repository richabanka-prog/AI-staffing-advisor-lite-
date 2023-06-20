import styled from 'styled-components'

export const TabFilterContainer = styled.div`
  display: flex;
  /* flex-wrap: wrap; */
  border: 1px solid #D0D5DD;
  border-radius: 0.3rem;
`;
export const Option = styled.div`
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-right: 1px solid #D0D5DD;
  background-color: ${props => props.active ? '#F4F5F7' : '#FFFFFF'};
  width: 5.5rem;
  text-align: center;
  white-space: nowrap;

  &:hover {
    background-color: #EDF2F7;
  }

  &:last-child {
    border-right: none;
  }
`;
export const Text = styled.span`
  color: ${props => props.active ? '#1D2939' : '#344054'};
  font-weight: ${props => props.active ? '600' : '400'};
  font-size: 0.9rem;
`;