import styled from "styled-components";

export const CardContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0;
  flex: 1;
  max-width: 300px;
`;

export const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  flex: 1;
`;

export const RightSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const Subheading = styled.h4`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  margin: 0;
  line-height: 1.4;
`;

export const ValueRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Value = styled.h2`
  color: #3D4759;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
`;

export const SubtextContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Subtext = styled.span`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
`;

export const GraphImage = styled.img`
  width: 80px;
  height: 20px;
  object-fit: contain;
`;

