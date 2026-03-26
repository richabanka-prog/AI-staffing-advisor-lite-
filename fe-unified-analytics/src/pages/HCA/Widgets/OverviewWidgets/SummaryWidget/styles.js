import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow: auto;
  height: 100%;
  flex: 1;
  /* gap: 1rem; */
  /* padding: 1rem; */
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* margin-bottom: 15px; */
  padding: 1rem 1.5rem;
`;

export const Title = styled.div`
  color: #373f50;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;

export const MoreInsights = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
`;

export const MoreInsightsText = styled.div`
  color: #283593;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const Content = styled.div`
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #e2e6f1;
  padding: 2rem 2rem;
`;

export const Column = styled.div`
  text-align: start;
`;

export const Value = styled.div`
  color: #373f50;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;

export const Label = styled.div`
  color: #6a7185;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;
