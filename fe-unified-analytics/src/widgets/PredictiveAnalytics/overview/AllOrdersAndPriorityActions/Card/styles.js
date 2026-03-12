import styled from "styled-components";

export const CardContainer = styled.div`
  position: relative;
  background: #FFFFFF;
  border: 1px solid ${({ $selected }) => ($selected ? "#303F9F" : "#CBD5E0")};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
  flex-shrink: 0;
  cursor: pointer;
  overflow: hidden;
  transition: box-shadow 0.2s ease-in-out;

  &:hover {
    box-shadow: 0 4px 16px rgba(82, 93, 194, 0.16);
  }
`;

export const SelectedBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: #303F9F;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px;
`;

export const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-right: 35px; 
`;

export const JobTitle = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #1A202C;
  margin: 0;
`;

export const CategoryRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const CategoryText = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #718096;
`;

export const CategorySeparator = styled.div`
  width: 1px;
  height: 14px;
  background: #718096;
  border-radius: 4px;
  flex-shrink: 0;
`;

export const MetricsRow = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`;

export const MetricItem = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const MetricLabel = styled.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #718096;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const MetricValue = styled.span`
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #1A202C;
`;

export const RiskChip = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  width: fit-content;
`;

export const ActionFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-radius: 8px;
  position: relative;
  background: linear-gradient(
    168.053deg,
    rgba(25, 118, 210, 0.05) 35.943%,
    rgba(40, 53, 147, 0.05) 30.573%,
    rgba(236, 64, 122, 0.05) 168.42%
  );
`;

export const ActionFooterLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
`;

export const ActionFooterText = styled.span`
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #303F9F;
`;

export const ChevronButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  position: relative;
  color: #303F9F;
`;
