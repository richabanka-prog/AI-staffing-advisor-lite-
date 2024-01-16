import styled from "styled-components";

export const JobOptimisationContainer = styled.div`

`
export const Header = styled.div`
  display: flex;
  align-items: center;
  padding: 1.5rem 1rem;
  border-bottom: 1px solid #E2E6F1;
`
export const Title = styled.h5`
  font-size: 1.2rem;
  font-weight: 600;
  color: #252F3F;
`
export const ScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`
export const ScoreText = styled.h6`
  color: #373F50;
  font-size: 1rem;
  font-weight: 600;
`
export const ScoreBarContainer = styled.div`
  background: #F1F5F9;
  border-radius: 0.5rem;
  padding: 0.5rem;
  position: relative;
  padding-top: 5rem;

  .JobOptimisation__ScoreBanner {
    position: absolute;
    bottom: 0.4rem;
  }
`
export const Label = styled.span`
  color: #6A7185;
  font-size: 0.9rem;
  font-weight: 500;
  position: absolute;
  bottom: -1.5rem;
  left: ${props => props.type === "low" ? "1%" : "96%"};
`
export const TabsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #ffffff;
  margin-top: 2rem;

  a {
    text-decoration: none;
  }
`;
export const TabContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1rem 1rem 1rem 2rem;
`
export const TabSectionTitle = styled.h6`
  color: #373F50;
  font-weight: 700;
  font-size: 1rem;
`
export const JdSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-top: 1px solid #E2E6F1;
  padding-top: 1rem;
`
export const JdScoreSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-top: 1px solid #E2E6F1;
  padding-top: 1rem;
`
export const JDContainer = styled.div`
  width: 100%;
  height: 40vh;
  overflow: auto;
  background: #F9F9FF;
  border-radius: 0.5rem;
`
