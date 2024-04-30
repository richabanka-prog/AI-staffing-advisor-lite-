import styled from "styled-components";

export const AtRiskContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  flex: 1;
`;

export const EntityHeading = styled.p`
  margin: 0;
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  margin-bottom: 1.25rem;
`;

export const EntityCount = styled.p`
  margin: 0;
  color: var(--Plain-Gray-700, #374151);
  font-size: 24px;
  font-weight: 800;
  line-height: 30px; /* 125% */
  margin-bottom: 0.25rem;
`;

export const HeaderContainer = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 2rem;
`;

export const Link = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
  z-index: 2;
  margin-top: 2rem;
  display: flex;
  justify-content: end;
`;
