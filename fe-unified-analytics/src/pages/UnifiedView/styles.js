import styled from "styled-components";
import { SubheaderContainer } from "../../components/Subheader/styles";

export const UnifiedViewContainer = styled.div`
  width: 100%;
  // height: 100vh;
  overflow-y: scroll;
  background-color: #f4f5fc;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${SubheaderContainer} & {
    padding: 1rem 0 1.5rem 0 !important;
    background-color: red;
  }
`
