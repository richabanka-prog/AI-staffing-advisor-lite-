import styled from "styled-components";
import { Body, StatsContainer, Stat } from "../../widgets/Programmatic/OverviewWidget/styles";

export const TeamPerformanceContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  height: 100%;
  padding: 2rem;
  padding-bottom: 0;
`;

export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #283593;
  font-size: 16px;
  font-weight: 500;
  position: relative;
`;

export const SelectedFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #3D4759;
  font-size: 14px;

  img {
    height: 12px;
    width: 12px;
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: 100%;
  padding-bottom: 2rem;
  overflow-y: auto;
`;
export const Row = styled.div`
  display: flex;
  gap: 1.5rem;

  & > * {
    width: 100%;
    min-height: 350px;
    ${({ index }) => index === 0 && "max-height: 350px;"}
    height: 100%;
  }

  &:first-child {
    & > * {
      min-height: 300px;
    }
  }
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 1rem;
  overflow: hidden;
  background-color: #ffffff;
  min-height: 350px;

  ${Body} {
    flex: 1;
  }
  ${StatsContainer} {
    flex: 1;
  }
  ${Stat} {
    flex: 1;
  }
`;