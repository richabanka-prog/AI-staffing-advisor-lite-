import styled from "styled-components";

export const TimeDistributionContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
  padding-left: 0.6rem;
  padding-right: 0.6rem;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 40vh;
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
  gap: 1rem;
  padding: 0.4rem 1.5rem 0.5rem 0.4rem;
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
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  z-index: 2;
`;
export const Filters = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
