import styled from 'styled-components'

export const TabContainer = styled.div`
  display: flex;
  background-color: #FFFFFF;

  a {
    text-decoration: none;
  }
`

export const Option = styled.div`
  position: relative;
  padding: 1rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  color: ${props => props.active ? "#283593" : "#252F3F"};
  border-bottom: ${props => props.active ? "2px solid #283593" : props.disabled ? "none" : "none"};
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};
  background-color: ${props => props.disabled ? "rgba(83, 71, 71, 0.1)" : "inherit"};

  &:hover {
    background-color: ${props => props.disabled ? "rgba(83, 71, 71, 0.1)" : "#EDF2F7"};
    border-bottom: ${props => props.disabled ? "none" : props.active ? "2px solid #283593" : "2px solid #EDF2F7"};;
  }
`
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: calc(100% + 0.8rem);
  left: 0;
  width: 100%;
  padding: 1rem 1.2rem;
  z-index: 3;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  bottom: calc(-1rem + 3px);
  left: 6rem;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-bottom: 10px solid #e2e8f0;
`;