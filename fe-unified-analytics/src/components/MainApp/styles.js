import styled from "styled-components";

export const MainAppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
`;

export const EmptyContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StyledContainer = styled.div``;

export const MainContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background: #f5f5f5;
  padding: 1.4rem 16px;
  flex: 1;
  overflow: auto;
  max-width: calc(100vw - 4rem);

  .content {
    display: grid;
    grid-template-areas:
      "one one one one"
      "two three three three"
      "four four four four"
      "five six six six"
      "seven seven seven seven"
      "eight eight eight eight";
    gap: 1rem;
  }

  .grid-1 {
    grid-area: one;
    display: grid;
    grid-template-columns: 1fr 3fr;
    gap: 1rem;
  }
`;
