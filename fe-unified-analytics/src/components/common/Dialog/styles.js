import styled from 'styled-components'

export const DialogContainer = styled.div`
  height: 100vh;
  background-color: white;
  min-width: 70vw;
  animation: slideInFromRight 0.3s ease-out;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;

  @keyframes slideInFromRight {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(0);
    }
  }
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
`