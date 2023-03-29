import styled from 'styled-components';

export const StyledContainer = styled.div`
  display: flex;
  height: calc(100vh - 56px);
  font-family: 'San Francisco';
`;

export const MainContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background: #f5f5f5;
  padding: 1.4rem 16px;
  flex: 1;
  overflow: auto;
  max-width: calc(100vw - 64px);

  .content {
    display: grid;
    grid-template-areas:  "one one"
                        "two three"
                        "four four"
                        "five six"
                        "seven seven"
                        "eight eight";
    gap: 1rem;
  }
  
  .grid-1 {
    grid-area: one;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 1rem;
  }
`;