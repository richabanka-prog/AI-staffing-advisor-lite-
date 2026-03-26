import styled from "styled-components";

export const StatWithLineChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.3rem")};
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

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border: ${(props) => (props.isBorder ? "1px solid #EDF2F7" : "none")};
  border-radius: 0.5rem;
`;

export const StatsIconContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;
export const ChartContainer = styled.div``;

export const ChartScoreContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => (props?.isIconPresent ? "row" : "column")};
  padding-left: ${(props) => (props?.isIconPresent || !props?.isBorder ? "" : "2rem")};
  padding-top: ${(props) => (props?.isIconPresent || !props?.isBorder ? "" : "1rem")};
  padding-bottom: ${(props) => (props?.isMulti ? "0.8rem" : "")};
  gap: ${(props) => (props?.isIconPresent ? "0.5rem" : "0")};
`;
export const ScoreText = styled.h3`
  color: #374151;
  font-weight: ${(props) => (props?.isIconPresent ? "600" : "700")};
  font-size: ${(props) => (props?.isIconPresent ? "1.1rem" : "1.5rem")};
`;
export const LabelText = styled.span`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
  text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  }
`;

export const LegendsContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.6rem;
  border-radius: 0.2rem;
`;
export const Label = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.9rem;
  font-weight: 400;
  white-space: nowrap;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  padding: 1rem 0;
  justify-content: space-between;
`;

export const Description = styled.h4`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
  display: flex;
  align-items: center;
`;
