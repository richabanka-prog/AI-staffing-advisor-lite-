import styled from "styled-components";

export const PieChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  align-items: center;
  gap: 1rem;
  justify-content: ${(props) => props.justify || "center"};
  flex: ${(props) => (props.orientation === "horizontal" ? "1" : "1 1 auto")};
  height: 100%;
  overflow: auto;
`;
export const ChartContainer = styled.div``;
export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: ${(props) => (props.orientation === "horizontal" ? "initial" : "1 1 auto")};
  height: 100%;
  max-height: 10rem;
  overflow: ${(props) => (props.orientation === "horizontal" ? "visible" : "auto")};
  justify-content: ${(props) =>
    props.orientation === "horizontal"
      ? props.length >= 5
        ? "flex-start"
        : "center"
      : "flex-start"};
  align-items: flex-start;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;
export const Label = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;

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

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;
