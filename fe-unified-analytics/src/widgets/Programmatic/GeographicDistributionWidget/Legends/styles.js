import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../../constants/AppConstants";

export const LegendsContainer = styled.div`
  min-width: 10rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 17rem;
  overflow-y: auto;
  padding-right: 0.6rem;
  flex: 1;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #F1F1F1;
  padding-bottom: 0.6rem;
  position: sticky;
  top: 0;
  background-color: #fff;
  z-index: 2;
`
export const Title = styled.div`
  color: #8B8B8B;
  font-weight: 500;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

