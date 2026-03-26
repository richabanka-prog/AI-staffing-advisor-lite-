import styled from "styled-components";
import { FunnelWidgetContainer } from "../../../widgets/common/FunnelWidget/styles";

export const DetailedInsightsAPIContainer = styled.div`
  width: 100%;
  height: calc(100vh - 4rem);
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;

  .DownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const FilterContainer = styled.div`
  width: 20%;
  height: 100%;
  border-radius: 1rem;
  overflow: hidden;
`;
export const WidgetsContainer = styled.div`
  width: 75%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 3;
  overflow: auto;

  ${FunnelWidgetContainer} {
    border-radius: 1rem;
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
  max-height: ${({ isLoading, index }) =>
    !isLoading && index === 0 ? "max(41vh, 400px)" : "none"};
`;
