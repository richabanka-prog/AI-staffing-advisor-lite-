import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SchedulesContainer = styled.div`
  background-color: #ffffff;
  padding: 1.5rem;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`
export const LoaderContainer = styled.div`
  min-height: 80vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FFFFFF;

  @media only screen and ${devices.mobile} {
    flex: 1 1 auto;
  }
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  img {
    cursor: pointer;
    height: 0.8rem;
    width: 0.8rem;
  }
`
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`
export const Subtitle = styled.div`
  color: #6A7185;
  font-weight: 400;
  font-size: 0.8rem;
`
export const Body = styled.div`
  box-shadow: 0px -1px 0px 0px #CBD5E0 inset;
  border: 1px solid #CBD5E0;
  border-radius: 0.3rem;
  padding-bottom: 0.4rem;

  th, td, table {
    border: none !important;
  }
`
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;

  @media only screen and ${devices.mobile} {
    flex: 0 0 auto;
  }
`
export const ReportName = styled.p`
  color: #161E2E;
  font-size: 0.9rem;
  font-weight: 400;
`
export const ReportType = styled.p`
  color: #6B7280;
  font-size: 0.8rem;
  font-weight: 400;
`
export const TableText = styled.p`
  color: #3D4759;
  font-size: 0.9rem;
  font-weight: 400;
`
