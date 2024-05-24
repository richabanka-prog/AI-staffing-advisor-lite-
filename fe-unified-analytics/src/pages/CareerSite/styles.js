import styled from "styled-components";
import { SubheaderContainer } from "../../components/Subheader/styles";

export const CareerSiteContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  background-color: #f4f5fc;
  padding: 1rem 0;

  ${SubheaderContainer} & {
    padding: 1rem 0 1.5rem 0 !important;
    background-color: red;
  }
`
export const ContentContainer = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`
export const EmptyContainer = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
