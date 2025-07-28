import styled from "styled-components";

export const CardContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  align-self: flex-start;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;
export const Title = styled.h4`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
  width: auto;
`;
export const Value = styled.h2`
  color: #3D4759;
  font-size: 1.1rem;
  font-weight: 700;
  width: auto;
`;
export const Change = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #718096;
  font-size: 0.8rem;
  font-weight: 400;
`;