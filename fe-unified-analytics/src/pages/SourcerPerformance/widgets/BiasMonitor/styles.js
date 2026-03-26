import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  /* border: 1px solid #E2E8F0; */
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  width: 100%;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
  flex: 1;
`;

export const ChartContainer = styled.div``;

export const Legend = styled.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const LegendColor = styled.div`
  width: 19.07px;
  height: 8px;
  background-color: ${(props) => props.color};
  border-radius: 5px;
`;

export const LegendText = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 1.43;
  color: #6b7280;
`;
