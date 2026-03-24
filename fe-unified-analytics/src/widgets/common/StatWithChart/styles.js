import styled from "styled-components";

export const StatWithChartWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.4rem")};
  padding: 20px 24px;
  height: 100%;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  /* gap: 1rem; */
`;
export const StatContainer = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;
export const Title = styled.h4`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: ${(props) => (props.maxWidth ? `${props.maxWidth}px` : "100%")};
`;
export const Value = styled.h2`
  color: #3d4759;
  font-size: 1.1rem;
  font-weight: 700;
  width: auto;
`;
export const Change = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.25rem;
  color: #718096;
  font-size: 0.8rem;
  font-weight: 400;

  img {
    margin-top: 0.4rem;
  }
`;
export const ChartContainer = styled.div``;
