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
`;

export const HomeButtonLink = styled.div`
  display: flex;
  margin-bottom: 1rem;
  margin-left: -0.3rem;
`;

export const HomeButtomText = styled.div`
  color: var(--indigo-800, #283593);
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 600;
  line-height: 1.25rem;
  margin-left: 0.25rem;
  cursor: pointer;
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
