import styled from "styled-components";

export const JobCompensationContainer = styled.div`
  background: #ffffff;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  height: 100%;
  flex: 1;
  padding: 1rem;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Body = styled.div`
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;

  & > * {
    flex: 1;
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const DetailedInsightsContainer = styled.div`
  z-index: 2;
`;

export const TextContainer = styled.div`
  font-size: 0.9rem;
  font-weight: 400;
  color: #9fa6b2;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;

  .span {
    color: #6b7280;
    font-weight: 600;
  }
`;
