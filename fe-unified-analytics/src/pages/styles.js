import styled from "styled-components";

export const PagesContainer = styled.div`
  height: 100vh;
  background-color: #f4f5fb;
`;

export const EmptyContainer = styled.div`
  height: 100%;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Body = styled.div`
  margin-left: ${(props) =>
    props.isRoadmapRoute ? "0" : props.isSidebarExpanded ? "14rem" : "5rem"};
  transition: ${(props) => (props.isRoadmapRoute ? "none" : "margin-left 0.3s ease-out")};
  height: calc(100vh - 3.5rem);
`;

export const Fallback = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`;
