import styled from "styled-components";

export const ModalBody = styled.div`
  padding: 24px;
  background-color: #fff;
  border-radius: 8px;
`;

export const Header = styled.div`
  display: flex;
  /* justify-content: space-between; */
  /* align-items: center; */
  flex-direction: column;
  gap: 1rem;
`;

export const Title = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
  margin: 0;
`;

export const Description = styled.p`
  font-size: 14px;
  font-weight: 500;
  color: #718096;
  margin-top: 4px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 16px;
  align-self: flex-end;

  img {
    height: 16px;
    width: 16px;
  }
`;

export const TableContainer = styled.div`
  margin-top: 24px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHead = styled.thead`
  text-align: left;
  color: #6b7280;
  font-size: 12px;
  padding: 16px;
`;

export const TableHeader = styled.th`
  border-bottom: 1px solid #e5e7eb;
  font-weight: 400;
  color: #1a202c;
  font-size: 12px;
  padding: 16px;
`;

export const TableBody = styled.tbody``;

export const TableRow = styled.tr`
  border-bottom: 1px solid #e5e7eb;
`;

export const TableCell = styled.td`
  padding: 16px;
  color: #3d4759;
  font-size: 12px;
  font-weight: 400;
`;

export const CandidateName = styled.div`
  font-weight: 500;
  color: #111827;
`;

export const CandidateExperience = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

export const MatchCell = styled.div`
  display: flex;
  align-items: center;

  span {
    font-weight: 500;
    padding: 6px 12px;
    border-radius: 12px;
    background-color: ${({ score }) => {
      if (score >= 90) return "#D1FAE5";
      if (score >= 80) return "#FEF3C7";
      return "#FEE2E2";
    }};
    color: ${({ score }) => {
      if (score >= 90) return "#065F46";
      if (score >= 80) return "#92400E";
      return "#991B1B";
    }};
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
`;
