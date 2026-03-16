import styled, { css } from "styled-components";

export const CompareContainer = styled.div`
  background: #ffffff;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid #edf2f7;
  justify-content: space-between;
  padding-right: 1rem;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
  padding: 1rem;
`;

export const SubHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
  padding: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Filters = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const ContentContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: stretch;

  & > * {
    flex: 1;
  }
`;
export const Footer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const Label = styled.label`
  display: flex;
  align-items: center;
  color: #4b5563;
  font-weight: 400;
  font-size: 0.8rem;
  gap: 0.5rem;
`;
export const Legend = styled.span`
  display: flex;
  align-items: center;
  gap: ${(props) => (props.space === "wide" ? "1rem" : "0.6rem")};

  div {
    display: flex;
    align-items: center;
    gap: 0.3rem;

    .legend-text {
      text-transform: lowercase;

      &:first-letter {
        text-transform: uppercase;
      }
    }
  }
  .l1 {
    width: 0.8rem;
    height: 0.4rem;
    background-color: #6e78d9;
  }
  .l2 {
    width: 0.8rem;
    height: 0.1rem;
    background-color: #30388d80;
  }
`;

export const LegendLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
  line-height: 20px;
  text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  }
`;

export const LegendContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-right: 1rem;

  ${(props) =>
    !!props.hasDownload &&
    css`
      gap: 1rem;
      margin-right: 0rem;
    `}
`;

export const DropdownContainer = styled.div`
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 1rem;
`;
