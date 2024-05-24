import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";

export const PerformanceMetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  border-radius: 12px;
  background: #ffffff;
  grid-area: eight;
`;
export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 0.4rem;

  @media screen and ${devices.mobile} {
    display: block;
  }
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;

  .Table-dropdown {
    z-index: 4;
  }
`;
export const Title = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: #252f3f;
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid #edf2f7;
`;
export const Body = styled.div`
  border: 1px solid #edf2f7;

  .Table__right-align {
    text-align: right;
    padding-right: 1rem;
  }
`;
export const ProjectedSpend = styled.div`
  color: #374151;
  font-weight: 400;
  font-size: 0.9rem;
  word-break: keep-all;
`;
export const Pacing = styled.span`
  color: ${(props) => props.color};
`;
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6A7185;
`
