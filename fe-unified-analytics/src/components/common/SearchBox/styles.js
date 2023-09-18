import styled from "styled-components";

export const SearchBoxContainer = styled.div`
  padding: 0.5rem 1.5rem;
  border: 1px solid #E8E8E8;
  border-bottom: none;
  display: flex;
  align-items: center;
  flex: 1;
  background-color: #FFFFFF;
  border-top-left-radius: 0.5rem;
  border-top-right-radius: 0.5rem;

  input {
    color: #4a5568;
  }

  input::placeholder {
    color: #9fa6b2;
    font-size: 14px;
  }

  .SearchImg {
    width: 0.9rem;
    height: 0.9rem;
  }
`

export const SearchInput = styled.input`
  width: 100%;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.25rem;
  font-size: 0.9rem;
`;

export const SearchImg = styled.img`
  
`;