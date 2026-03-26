import styled from "styled-components";

export const WigdetLoaderContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 1rem;
  background-color: #ffffff;
`;
export const SpinnerContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: 5rem;
  height: 6rem;
`;

export const Bar = styled.div`
  background-color: #e8eaf6;
  width: 14%;
  height: 46%;
  animation: expand 0.8s ease-in-out infinite;

  &:nth-child(1) {
    animation-delay: 0s;
  }

  &:nth-child(2) {
    animation-delay: 0.2s;
  }

  &:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes expand {
    0% {
      height: 40%;
    }
    50% {
      height: 60%;
    }
    100% {
      height: 40%;
    }
  }
`;
