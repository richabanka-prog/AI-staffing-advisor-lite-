import styled from "styled-components";

export const JbOptimisePromptContainer = styled.div`
  flex: 1;
  background: #f9f9f9;
  padding: 2rem 30%;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
`;
export const Title = styled.h5`
  font-size: 1.2rem;
  font-weight: 700;
  color: #373f50;
  text-align: center;
`;
export const Ul = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  text-align: center;
`;
export const Text = styled.h6`
  font-size: 1rem;
  font-weight: 500;
  color: #565d70;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  /* text-align: center; */
`;
export const Bullet = styled.div`
  height: 5px;
  width: 5px;
  border-radius: 50%;
  background: #565d70;
`;
export const Button = styled.button`
  background: #283593;
  padding: 0.5rem 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 0.3rem;
  border: none;
  cursor: pointer;
`;
