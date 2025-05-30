import styled from "styled-components";
import { PublisherAnalysisContainer } from "../../widgets/Programmatic/PublisherAnalysisWidget/styles";
import { JobCompensationCompareContainer } from "../../widgets/Programmatic/JobCompensationCompareWidget/styles";

export const JobCompensationContainer = styled.div`
  /* background: #ffffff; */
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: calc(100vh - 3.5rem);
  padding: 2rem;

  .DownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;
export const Body = styled.div`
  display: flex;
  gap: 1rem;
  flex: 1;
  height: 100%;
  overflow-y: auto;
`;
export const FiltersContainer = styled.div`
  height: 100%;
  width: 20%;
`;
export const WidgetsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1 1 auto;
  overflow-y: auto;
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
  overflow: hidden;
  overflow: ${({ shouldScroll }) => shouldScroll ? "auto" : "none"};
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
  overflow: ${({ shouldScroll }) => shouldScroll ? "auto" : "none"};

  & > * {
    width: 100%;
    min-height: 300px;
    height: 100%;
    overflow: ${({ shouldScroll }) => shouldScroll ? "auto" : "none"};
  }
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

export const Title = styled.h1`
  font-size: 1.25rem;
  font-weight: 600;
  color: #101828;
`;

export const Arrow = styled.div`
  display: initial;
  position: absolute;
  top: 75%;
  right: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const Link = styled.a`
  color: #303f9f;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
`;

export const InfoTitle = styled.h4`
  font-weight: 600;
  font-size: 0.9rem;
  color: #3d4759;
`;

export const BetaText = styled.p`
  color: #3d5afe;
  font-size: 0.9rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.2rem;
  cursor: pointer;
  position: relative;
`;

export const InfoContainer = styled.div`
  display: initial;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 100%;
  left: -9rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  cursor: default;
  background-color: #ffffff;
`;
