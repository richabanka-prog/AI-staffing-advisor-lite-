import styled from "styled-components";

export const StatCard = styled.div`
  border-radius: 8px;
  border: 1px solid var(--gray-border-02, #e2e8f0);
  opacity: 0.8;
  background: #fff;
  display: flex;
  flex:1;
  padding: 16px;
  flex-direction: column;
  justify-content: center;
  align-items: start;
`;

export const DescriptionIcon = styled.img`
  margin-right: 0.25rem;
`;

export const StatTitle = styled.div`
  color:  #1a202c;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const StatValue = styled.div`
  color:  #1a202c;
  font-size: 24px;
  font-weight: 600;
  line-height: 28px;
  padding-top: 8px;
`;

export const StatDiff = styled.div`
  display: flex;
  align-items: center;
  padding-top: 4px;
  color:  #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;