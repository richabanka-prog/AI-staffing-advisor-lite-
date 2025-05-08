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
export const WidgetContainer = styled.div`
  flex: 2;
  width: 100%;
  height: 100%;
`;
export const TableContainer = styled.div`
  flex: 3;
  width: 100%;
  height: 100%;
  overflow-y: auto;
`;
export const LoadingContainer = styled.div`
  flex: 1;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 1px solid rgb(208, 213, 221); */
  border-radius: 0.3rem;
  background-color: #ffffff;
`;