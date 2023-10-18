import styled from "styled-components";

export const SourceWiseContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
`;
export const EmptyContainer = styled.div`
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
  }
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  padding: 0.9rem 1rem 1rem;
  box-sizing: border-box;
`;

export const LegendsContainer = styled.div`
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
  position: fixed;
  z-index: 2;
  left: 1rem;
  bottom: 1rem;
`;

export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 17px;
  box-sizing: border-box;
`;

export const Legend = styled.div`
  height: 5px;
  width: 10px;
  background: ${(props) => props.legend};
`;

export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #475467;
`;


export const Link = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  z-index: 2;
`;
