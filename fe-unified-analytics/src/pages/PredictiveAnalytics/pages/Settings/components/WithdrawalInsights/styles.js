import styled from "styled-components";

export const WithdrawalInsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  padding: 1.5rem;
`;
export const Section = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  /* gap: 0.5rem; */
`;
export const Text = styled.p`
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;
export const SubText = styled.p`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
`;
export const InputContainer = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
  /* gap: 1rem; */
`;
export const Input = styled.input`
  width: 100px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 0.2rem 0.8rem;
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;

export const ErrorBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #3d4759;
  font-size: 14px;
  font-weight: 400;
  border: 1px solid #ef9a9a;
  background-color: #ffebee;
  padding: 12px 16px;
  border-radius: 4px;
`;
