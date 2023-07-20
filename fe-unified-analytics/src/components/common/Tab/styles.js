import styled from 'styled-components'

export const TabContainer = styled.div`
  display: flex;
  background-color: #FFFFFF;

  a {
    text-decoration: none;
  }
`

export const Option = styled.div`
  padding: 1rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  color: ${props => props.active ? "#283593" : "#252F3F"};
  border-bottom: ${props => props.active ? "2px solid #283593" : "none"};
  cursor: pointer;

  &:hover {
    background-color: #EDF2F7;
  }
`