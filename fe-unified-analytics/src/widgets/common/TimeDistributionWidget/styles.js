import styled from "styled-components";

export const TimeDistributionContainer = styled.div`
  background: #ffffff;
  position: relative;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;

  .GlobeIconTextContainer {
    left: auto;
    right: -1rem;
  }
`;
export const TextContainer = styled.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
  position: relative;

  .InfoIcon {
    cursor: pointer;
    width: 1.3rem;
    margin-top: 0.1rem;
  }
`;
