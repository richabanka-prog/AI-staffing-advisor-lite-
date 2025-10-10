import styled from "styled-components";
import { ThContainer } from "../../../../../components/common/Th/styles";

export const HiringPipelineWidgetContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f3f4f6;
  padding: 24px 16px 12px 16px;
`;

export const ContentContainer = styled.div`
  display: flex;
  gap: 2rem;
  flex: 1;
  padding: 16px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 1024px) {
    min-width: auto;
  }
`;

export const StatCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 1rem 0;
`;

export const StatTitle = styled.h4`
  color: #374151;
  font-size: 14px;
  font-weight: 500;
`;

export const StatValue = styled.h3`
  color: #283593;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
`;

export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
  overflow: auto;
  border-top: none;

  ${ThContainer} {
    padding: 0.6rem 0.5rem 0.6rem 1rem;
  }
`;

export const EmptyStateContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  flex: 1;
`;

// Right alignment component for numeric columns
export const RightAlign = styled.div`
  text-align: right;
  width: 100%;
`;
