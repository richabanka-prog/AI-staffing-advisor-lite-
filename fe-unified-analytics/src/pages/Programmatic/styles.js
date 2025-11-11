import styled, { css } from "styled-components";
import { DialogContainer } from "../../components/common/Dialog/styles";

export const ProgrammaticContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  height: 100%;

  .CopilotPromo {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .SearchFilter {
    top: 2.5rem !important;
  }

  .ExtendedFilter {
    top: 2.5rem !important;
  }

  .Multiselect {
    top: 2.5rem !important;
  }

  .open {
    display: initial;
  }

  .close {
    display: none;
  }

  ${(props) =>
    !!props.isSalesDemo ?
      css`
      ${DialogContainer} {
        width: 1276px;
        min-width: fit-content;
      }
    ` :
      css`
      ${DialogContainer} {
        width: 85vw;
      }
    `}
`;
export const ContentContainer = styled.div`
  padding: ${props => !props.canShowHeaderContent ? "0" : "2rem 2rem 0 2rem"};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
  overflow-y: auto;
`
export const EmptyContainer = styled.div`
  min-height: 65vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
