import styled from "styled-components";
import { HiringFunnelContainer } from "../../../widgets/Programmatic/HiringFunnelWidget/styles";

export const DetailedInsightsAPIContainer = styled.div`
  width: 100%;
  height: calc(100vh - 3rem);
  display: inline-flex;
  gap: 1rem;
  padding: 1.5rem;

  .DownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const FilterContainer = styled.div`
  width: ${props => props.isLoading ? "0%" : "25%"};
  height: 100%;
`;
export const WidgetsContainer = styled.div`
  width: 70%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 3;

  ${HiringFunnelContainer} {
    border-radius: 1rem;
  }
`;
export const LoaderContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
