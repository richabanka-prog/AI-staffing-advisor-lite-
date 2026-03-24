import styled from "styled-components";

export const ReportDownloadFormContainer = styled.div`
  background-color: #ffffff;
  box-shadow: 0px 4px 6px 0px #0000000d;
  box-shadow: 0px 10px 15px 0px #0000001a;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  max-width: 35vw;
  padding: 1.2rem;
  gap: 1rem;
  overflow-y: visible;
`;
export const Header = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #252f3f;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  .DownloadSchedule__dropdown {
    z-index: auto;
    background-color: #ffffff;
  }
`;
export const Selections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: height 0.3s ease-in;
`;
export const Label = styled.div`
  font-size: 0.9rem;
  font-weight: 400;
  color: #374151;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .loading-svg {
    img {
      animation: rotate 3s linear infinite;
      width: 16px;
      height: 16px;
    }
  }
`;
