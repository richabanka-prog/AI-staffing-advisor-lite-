import styled from "styled-components";

export const BarChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
`;
export const ContentContainer = styled.div`
  height: 100%;
  flex: 1;
`;
export const ChartContainer = styled.div``;
export const LabelText = styled.p`
  color: #718096;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const TextContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const Text = styled.p`
  color: ${(props) => props.textColor || "#22c55e"};
  font-size: 1rem;
  font-weight: 600;
`;
