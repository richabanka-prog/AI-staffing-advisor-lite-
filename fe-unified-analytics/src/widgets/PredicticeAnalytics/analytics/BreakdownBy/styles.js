import styled from 'styled-components';

export const BreakdownByContainer = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "20px"};
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`;
export const Body = styled.div`
  display: flex;
  gap: 2rem;
  flex: 1;
  height: 100%;
`;

export const ChartContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const ChartInfoContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: #3D4759;
  font-size: 14px;
  font-weight: 400;
`;

export const TableContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;