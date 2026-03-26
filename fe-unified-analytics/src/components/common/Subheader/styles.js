import styled from "styled-components";

export const SubheaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.5rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;
export const WelcomeTextContainer = styled.div`
  color: #1a202c;
  font-size: 1.2rem;
  font-weight: 400;
  display: flex;
  align-items: center;
`;
export const Title = styled.div`
  color: #161e2e;
  font-weight: 600;
  font-size: 1.2rem;
`;
export const Text = styled.div`
  color: #565d70;
  font-weight: 400;
  font-size: 0.9rem;
`;
export const SaveScheduleContainer = styled.div`
  display: flex;
  align-items: stretch;
  gap: 1rem;

  .Subheader__button {
    padding: 0.5rem 0.8rem;

    img {
      filter: invert(75%);
    }
  }
`;
