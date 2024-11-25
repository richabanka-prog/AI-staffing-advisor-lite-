import styled from "styled-components";

export const RoadmapSidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 2rem 0 2rem 4rem;
  min-width: 280px;
  align-items: center;
`;

export const RoadmapSidebarOption = styled.div`
  display: flex;
  align-items: center;
  padding: 0px 8px;
  gap: 8px;
  cursor: pointer;
  height: 40px;
  align-items: center;
  border-radius:8px;
  width: 100%;
  padding: 0px 16px;
  &:hover {
    background: #e4e8ff;
  }
  // text styles
  color: #303f9f;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;
