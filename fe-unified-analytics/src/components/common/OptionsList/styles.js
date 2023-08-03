import styled from "styled-components";

export const OptionsListContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #FFFFFF;
  box-shadow: 0px 1px 3px 0px #0000001A;
  box-shadow: 0px 1px 2px 0px #0000000F;
  border-radius: 0.3rem;
  border: 1px solid #E8E8E8;
`
export const Option = styled.div`
  font-size: 0.8rem;
  font-weight: 400;
  color: #252F3F;
  padding: 0.5rem 1rem;
  cursor: pointer;
  text-align: left;

  &:hover {
    background-color: rgb(237, 242, 247);
  }
`