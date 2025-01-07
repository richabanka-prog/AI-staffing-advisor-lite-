import styled from "styled-components";
import { SIZES, devices } from "../../constants/AppConstants";

export const UnifiedViewContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 0;
`