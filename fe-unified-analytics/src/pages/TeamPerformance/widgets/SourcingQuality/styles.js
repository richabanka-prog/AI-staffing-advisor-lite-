import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
`;

export const ChartContainer = styled.div``;

export const InsightBox = styled.div`
  background: rgba(228, 232, 255, 0.43);
  border: 1.5px solid #b9a9f7;
  border-radius: 8px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
`;

export const InsightText = styled.p`
  font-weight: 500;
  font-size: 14px;
  line-height: 1.43;
  color: #6b7280;
  margin: 0;
`;
