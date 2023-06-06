import styled from "styled-components";

export const GeographicDistributionContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
  padding-left: 0.6rem;
  padding-right: 0.6rem;
  grid-area: three;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 22rem;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
    font-size: 1rem;
  }
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.4rem 0rem;

  .Demographic__label {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0.5rem 1rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
  }
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #7f7f7f;
`;
export const Link = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
`;
export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;
