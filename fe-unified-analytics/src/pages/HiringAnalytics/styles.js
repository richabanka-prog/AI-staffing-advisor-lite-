import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const HiringAnalyticsContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 2rem 0 0 0;
  height: calc(100vh - 3.5rem);
  overflow-x: hidden;

  .DownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  @media screen and ${devices.mobile} {
    display: block;
    padding-left: 1rem;
    height: inherit;
  }
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0 3rem;
`;

export const HomeButtonLink = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const HomeButtomText = styled.div`
  color: #283593;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - 3.5rem);
  flex: 1;
  overflow-y: auto;
  gap: 1.5rem;
  padding: 2rem;
`;

export const FilterContainer = styled.div`
  width: max(20%, 350px) !important;
  height: 100%;
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 1rem;
  background-color: #ffffff;
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;

  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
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

