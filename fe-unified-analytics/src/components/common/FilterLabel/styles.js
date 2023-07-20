import styled from 'styled-components'

export const FilterLabelContainer = styled.div`
  background-color: #FFFFFF;
  padding: 0.5rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
  border: 1px solid #CED4DA;
  border-radius: 0.4rem;
`
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: ${props => props.bold ? "600" : "400"};
  color: #374151;
`