import styled from "styled-components";

export const StatContainer = styled.div`
  display: flex;
  gap: 0.8rem;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;
export const Title = styled.div`
  color: #252f3f;
  font-weight: 500;
  font-size: 1rem;
`;
export const ValueText = styled.div`
  color: #4b5563;
  font-weight: 400;
  font-size: 0.9rem;
`;
export const Progress = styled.div`
  height: 0.5rem;
  background-color: ${(props) => (props.bgColor ? props.bgColor : "#485ABB")};
  width: 4rem;
`;
