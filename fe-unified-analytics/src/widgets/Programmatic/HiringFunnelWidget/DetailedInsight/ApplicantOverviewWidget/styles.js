import styled from "styled-components";

export const ApplicantOverviewContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  height: 100%;
  flex: 1;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  z-index: 3;
  gap: 1rem;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex: 1;
  gap: 1rem;
  min-height: 0;
`;

export const MapContainer = styled.div`
  flex: 0 0 40%;
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const TableContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border-radius: 0.5rem;
`;

export const TableWrapper = styled.div`
  flex: 1;
  max-height: 22rem;
  overflow-y: auto;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
`;

export const EmptyContainer = styled.div`
  width: 100%;
  height: 20rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;
