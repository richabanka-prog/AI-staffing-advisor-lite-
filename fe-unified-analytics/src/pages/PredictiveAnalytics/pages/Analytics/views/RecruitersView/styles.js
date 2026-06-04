import styled from "styled-components";

export const ViewWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  min-height: 0;
  height: 100%;
  overflow-y: auto;
  scrollbar-width: thin;
  padding-bottom: 124px;
`;

export const RowFlex = styled.div`
  display: flex;
  gap: 16px;
  align-items: stretch;

  & > * {
    flex: 1;
    min-width: 0;
  }
`;

export const SectionCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const SectionTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
`;

export const SectionSubtitle = styled.div`
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 12px;
  color: #718096;
`;

export const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const PlaceholderBody = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94a3b8;
  font-size: 13px;
`;
