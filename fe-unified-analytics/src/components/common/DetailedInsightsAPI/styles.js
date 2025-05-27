import styled from "styled-components";
import { HiringFunnelContainer } from "../../../widgets/Programmatic/HiringFunnelWidget/styles";

export const DetailedInsightsAPIContainer = styled.div`
  width: 100%;
  height: calc(100vh - 4rem);
  display: flex;
  gap: 1rem;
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
`;
export const WidgetsContainer = styled.div`
  width: 75%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 3;

  ${HiringFunnelContainer} {
    border-radius: 1rem;
  }
`;
export const LoadingContainer = styled.div`
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 1rem;
  background-color: #ffffff;
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 1rem;
  background-color: #ffffff;
  overflow: ${({ shouldScroll }) => shouldScroll ? "auto" : "none"};
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
  overflow: ${({ shouldScroll }) => shouldScroll ? "auto" : "none"};

  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
  }
`;