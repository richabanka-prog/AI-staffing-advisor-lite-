import styled from "styled-components";

export const ColumnChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${(props) => (props.isEmpty ? "0" : "2rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const Body = styled.div`
  flex: 1;
`;

export const ChartContainer = styled.div``;

export const StatContainer = styled.div``;

export const StatValue = styled.div`
  color: var(--gray-text-04, #3d4759);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.75rem;
`;

export const StatLabel = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.8rem;
  font-weight: 400;
  line-height: normal;
`;
