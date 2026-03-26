import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Description = styled.p`
  font-size: 12px;
  line-height: 1.67;
  color: #3d4759;
  margin: 0;
`;

export const Table = styled.div`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1.6fr 0.8fr 1fr 2fr;
  background: #eff3f8;
  padding: 12px;
  gap: 12px;
  border-bottom: 1px solid #e2e8f0;
`;

export const TableHeaderCell = styled.div`
  font-size: 12px;
  line-height: 1.5;
  color: #718096;
  font-weight: 400;
`;

export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1.6fr 0.8fr 1fr 2fr;
  padding: 12px;
  gap: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  align-items: center;
`;

export const DepartmentCell = styled.div`
  font-size: 14px;
  line-height: 1.43;
  color: #3d4759;
`;

export const RiskBadge = styled.div`
  background: #ffebee;
  color: #d32f2f;
  border-radius: 100px;
  padding: 2px 12px;
  font-size: 12px;
  line-height: 1.5;
  font-weight: 500;
  width: fit-content;
`;

export const ProgressBarContainer = styled.div`
  width: 100%;
  height: 6px;
  background: #e8eaf6;
  border-radius: 2px;
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ProgressBar = styled.div`
  width: ${(props) => props.value}%;
  height: 100%;
  background: #d32f2f;
  border-radius: 2px;
`;

export const ProgressValue = styled.span`
  font-size: 12px;
  line-height: 1.5;
  color: #3d4759;
  margin-left: 8px;
`;

export const IssueCell = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: #3d4759;
`;
