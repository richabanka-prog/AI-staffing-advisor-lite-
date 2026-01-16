import styled from "styled-components";

export const OverviewWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow: auto;
  height: 100%;
  flex: 1;
  gap: 1rem;
  padding: 1rem 0;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 1rem;
  align-items: center;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

export const Stat = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  flex: 1;

  &:nth-child(odd) {
    background-color: #f7fafc;
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const StatDescription = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const StatTitle = styled.div`
  display: flex;
  flex-direction: column;
`;

export const StatValue = styled.div`
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  color: #252f3f;
`;
export const Label = styled.div`
  font-style: normal;
  font-weight: 600;
  font-size: 1rem;
  line-height: 24px;
  color: #374151;
`;
export const EmptyData = styled.p`
  font-weight: 500;
  font-size: 0.9rem;
  line-height: 2rem;
  width: max-content;
  display: flex;
  align-items: center;
  text-align: right;
  color: #9fa6b2;
`;

export const CalulatedInfo = styled.div`
  display: flex;
  align-items: center;
  margin-top: 2px;
`;

export const DescriptionIcon = styled.img`
  margin-right: 0.25rem;
`;

export const Description = styled.span`
  color: #6b7280;
  font-weight: 400;
  font-size: 0.75rem;
  line-height: 0.9rem;
`;

export const TooltipText = styled.div`
  padding: 0 0.5rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: #fff;
`;

export const SubMetricValue = styled.span`
  color: #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-wrap: break-word;
`;

export const StatValueContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;
  gap: 0.25rem;
`;

export const SubMetricValueBold = styled.span`
  font-weight: 600;
  color: #6b7280;
  font-size: 12px;
  line-height: 18px;
  word-wrap: break-word;
`;