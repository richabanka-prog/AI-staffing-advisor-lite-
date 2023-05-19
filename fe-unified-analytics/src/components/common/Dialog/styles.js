import styled from 'styled-components'

export const DialogContainer = styled.div`
  height: 100vh;
  background-color: white;
  width: 20vw;
  animation: slideInFromRight 0.3s ease-out;

  @keyframes slideInFromRight {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(0);
    }
  }
`;