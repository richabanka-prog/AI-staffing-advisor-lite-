import styled from "styled-components";

export const DimensionContainer = styled.div`
  position: relative;

  .Options__position {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    z-index: 3;
    background: ${(props) => (props.red ? "red" : " #FFFFFF")};
    border: 1px solid #e2e8f0;
    box-shadow: 0px 4px 6px 0px #0000000d;
    box-shadow: 0px 10px 15px 0px #0000001a;
  }
  .Options__position_end {
    top: -550%;
  }
`;
export const Campaign = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.6rem;
  text-transform: capitalize;
  color: #303f9f;
  font-size: 0.9rem;
  font-weight: 500;
  min-width: 10rem;
  cursor: ${(props) => (props.active ? "pointer" : "default")};
`;
