import styled from "styled-components";

export const JobQualityContainer = styled.div`
  background: #FFFFFF;
  position: relative;
  display: flex;
  gap: 1rem;
  padding-bottom: 1rem;
  padding-right: 1rem;
  height: calc(100vh - 4rem);

  .ScoreModal {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
`
export const BetaText = styled.p`
  color: #3D5AFE;
  font-size: 0.9rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.2rem;
  cursor: pointer;
  position: relative;

  img {
    margin-top: 0.1rem;
  }
`
export const InfoContainer = styled.div`
  display: initial;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 50%;
  transform: translateY(-20%);
  left: calc(100%  + 0.9rem);
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  cursor: default;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  display: initial;
  position: absolute;
  top: 20%;
  left: calc(100%);
  transform: translateY(-50%);
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(90deg);
`;
export const Link = styled.a`
  color: #303F9F;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
`
export const InfoTitle = styled.h4`
  font-weight: 600;
  font-size: 0.9rem;
  color: #3D4759;
  margin-bottom: 0.3rem;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.2rem;
  gap: 1.2rem;
  width: calc(100vw - 25rem);
  height: calc(100vh - 4rem);
  overflow-y: scroll;
`
export const ScoreContainer = styled.div`
  margin-top: 1rem;
  width: 20rem;
  height: 100%;
  overflow-y: scroll;
  border-radius: 0.5rem;
  border: 1px solid #E2E6F1;
`
export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  align-items: flex-start;
`;

export const HomeButtonLink = styled.div`
  display: flex;
  cursor: pointer;
`;

export const HomeButtonText = styled.div`
  color: var(--indigo-800, #283593);
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 600;
  line-height: 1.25rem;
  margin-left: 0.25rem;
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  overflow-y: visible;

  .Job-quality__SearchBox {
    width: 20rem;
  }
`
export const GroupFilter = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 0.5rem;
  background: #E9ECFF;
  color: #3A4BC9;
  font-size: 0.9rem;
  font-weight: 600;
  border: none;
  border-radius: 0.3rem;
  cursor: pointer;

  .JobQuality__Group-dropdown {
    position: absolute;
    top: calc(100% + 0.2rem);
    left: 0;
    z-index: 2;
    width: 100%;
    border-radius: 0.3rem;
  }
`
