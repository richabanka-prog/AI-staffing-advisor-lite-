import styled from "styled-components";
import { SubheaderContainer } from "../../components/Subheader/styles";

export const CRMContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100vh;
  overflow: scroll;
}

  ${SubheaderContainer} & {
    padding: 1rem 0 1.5rem 0 !important;
    background-color: red;
  }
`;
