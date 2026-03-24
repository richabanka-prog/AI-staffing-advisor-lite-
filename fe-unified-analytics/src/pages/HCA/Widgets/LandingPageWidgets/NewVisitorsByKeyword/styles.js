import styled, { css } from "styled-components";

export const CompareContainer = styled.div`
  background: #ffffff;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
  padding: 1rem;
  padding-top: 0.8rem;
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

export const DropdownContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const Filters = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: stretch;
  gap: 1rem;

  & > * {
    flex: 1;
  }
`;
export const Footer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const DetailedInsightsContainer = styled.a`
  align-self: flex-end;
`;

export const LegendContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-right: 1rem;

  ${(props) =>
    !!props.hasDownload &&
    css`
      gap: 1rem;
      margin-right: 0rem;
    `}
`;

export const LegendLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
  line-height: 20px;
`;

export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  justify-self: flex-end;
  gap: 1rem;
`;

export const PlotRatioContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 220px;
  overflow: auto;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const LegendContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
`;

export const Marker = styled.div`
  background: ${(props) => props.color || "red"};
  width: 0.9rem;
  height: 0.5rem;
  border-radius: 0.3rem;
`;
export const Label = styled.div`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.orientation === "horizontal" ? "row" : "column")};
  align-items: center;
  gap: 2.5rem;
  justify-content: center;
  flex: 1;
`;
