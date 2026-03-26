import styled from "styled-components";

export const CardContainer = styled.div`
  background: #ffffff;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 20px 16px 20px;
  width: ${({ $width }) => ($width ? `${$width}px` : "340px")};
  flex-shrink: 0;
  cursor: pointer;
  transition: box-shadow 0.2s ease-in-out;

  &:hover {
    box-shadow: 0 4px 16px rgba(82, 93, 194, 0.16);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  gap: 16px;
  align-items: flex-start;
  height: 68px;
`;

export const IconChip = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 100px;
  background: ${({ bgColor }) => bgColor || "#E8EAF6"};
  flex-shrink: 0;
  overflow: hidden;
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

export const Heading = styled.p`
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: #1a202c;
  margin: 0;
`;

export const Description = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #3d4759;
  margin: 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const Divider = styled.div`
  width: 100%;
  height: 0;
  border-top: 1px dashed #cbd5e0;
`;

export const MetricsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const MetricsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const MetricItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const MetricValue = styled.span`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #3d4759;
`;

export const ChevronButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;
