import styled from "styled-components";

export const PriorityActionsContainer = styled.div`
  width: 100%;
  height: 700px;
  padding-bottom: 16px;
  position: relative;
  background: white;
  overflow: hidden;
  border-radius: 12px;
  outline: 1px #1976d2 solid;
  outline-offset: -1px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
`;

export const HeaderSection = styled.div`
  align-self: stretch;
  padding-left: 24px;
  padding-right: 24px;
  padding-top: 20px;
  padding-bottom: 20px;
  background: white;
  justify-content: space-between;
  align-items: center;
  display: inline-flex;
`;

export const HeaderRow = styled.div`
  align-self: stretch;
  justify-content: space-between;
  align-items: center;
  display: inline-flex;
  width: 100%;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const AIIconContainer = styled.div`
  display: flex;
  align-items: center;

  img {
    width: 30px;
    height: 30px;
  }
`;

export const TitleText = styled.span`
  color: #1a202c;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;

export const HeaderRight = styled.div`
  height: 32px;
  overflow: hidden;
  border-radius: 8px;
  outline: 1px #cbd5e0 solid;
  outline-offset: -0.5px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const FilterButtonsContainer = styled.div`
  display: flex;
  height: 32px;
  border-radius: 8px;
  overflow: hidden;
  outline: 1px #cbd5e0 solid;
  outline-offset: -0.5px;
  align-items: center;
  justify-content: center;
`;

export const FilterButton = styled.button`
  height: 32px;
  padding: 10px 16px;
  background: ${(props) => (props.active ? "#EFF3F8" : "white")};
  border: none;
  cursor: pointer;
  color: #3d4759;
  font-size: 14px;
  font-weight: ${(props) => (props.active ? "600" : "500")};
  line-height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  ${(props) =>
    props.isFirst &&
    `
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
  `}

  ${(props) =>
    props.isLast &&
    `
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
  `}
  
  &:hover {
    background: ${(props) => (props.active ? "#EFF3F8" : "#F7FAFC")};
  }

  &:not(:last-child) {
    border-right: 1px #cbd5e0 solid;
  }
`;

export const Body = styled.div`
  align-self: stretch;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 20px;
  display: flex;
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  max-height: calc(700px - 80px);

  scrollbar-width: thin;
  scrollbar-color: #cbd5e0 transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: #cbd5e0;
    border-radius: 4px;
  }
`;

export const ActionsList = styled.div`
  align-self: stretch;
  padding-left: 24px;
  padding-right: 24px;
  background: white;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
  display: flex;
`;

export const ActionCard = styled.div`
  cursor: pointer;
  align-self: stretch;
  padding: 16px;
  border-radius: 8px;
  outline: 1px #e2e8f0 solid;
  outline-offset: -1px;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 12px;
  display: flex;
  transition: box-shadow 0.2s ease-in-out;

  &:hover {
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

export const ActionCardHeader = styled.div`
  align-self: stretch;
  justify-content: space-between;
  align-items: center;
  display: inline-flex;
`;

export const BadgesContainer = styled.div`
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
  display: flex;
`;

export const PriorityBadge = styled.div`
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

export const CategoryBadge = styled.div`
  padding: 6px 8px;
  background: #eff3f8;
  border-radius: 8px;
  color: #718096;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

export const ViewDetailsContainer = styled.div`
  justify-content: flex-start;
  align-items: center;
  gap: 4px;
  display: flex;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

export const ViewDetailsText = styled.span`
  color: #303f9f;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const ActionCardContentContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;
export const ActionCardContentLeft = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 4px;
`;
export const ActionCardContentRight = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

export const ActionTitle = styled.div`
  color: #3d4759;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
`;

export const ActionDescription = styled.div`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const EmptyStateContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
  padding: 24px;
`;
