import styled from "styled-components";
import { SaveScheduleContainer } from "../../components/common/Subheader/styles";

export const CareerAndJobSiteContainer = styled.div`
  width: 100%;
  height: calc(100vh - 2rem);
  overflow-y: scroll;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;

  .WidgetDownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-bottom: 1rem;

  ${SaveScheduleContainer} {
    margin-top: ${(props) => (props.isTabView ? "-5.5rem" : "0")};
  }
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 2rem;
  height: 100%;
  overflow-y: scroll;
`;
export const Row = styled.div`
  display: flex;
  gap: 1.5rem;

  & > * {
    width: 100%;
    min-height: 350px;
    max-height: 400px;
    height: 100%;
  }

  &:first-child {
    max-height: 360px;
  }

  ${({ shouldLimitHeight }) =>
    shouldLimitHeight &&
    `
    &:last-child {
      max-height: none;

      & > * {
        max-height: none;
      }
    }
  `}
`;
export const EmptyContainer = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TabContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: #e2e8f0;
  padding: 6px;
  width: fit-content;
  border-radius: 6px;

  div {
    gap: 4px;
  }
  a {
    text-decoration: none;
  }
`;
