import styled from "styled-components";

export const FilterWidgetContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.2rem 0;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
  gap: 0.8rem;

  span {
    padding-left: 2rem;
  }
`;
export const Selection = styled.div`
  background-color: #e2e8f0;
  align-items: center;
  padding: 0.2rem 1.2rem 0.2rem 2rem;
  color: #718096;
  font-weight: 400;
  font-size: 0.8rem;
  border: 1px solid #e2e8f0;
`;
export const GroupContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
  padding-bottom: 1rem;
`;
export const GroupTitle = styled.div`
  color: #9fa6b2;
  font-weight: 400;
  font-size: 0.9rem;
  padding: 0rem 2rem;
`;
export const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;
export const Option = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.7rem;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
  padding: 0rem 2rem;

  &.isDraging {
    border: 0.5px solid var(--cool-gray-300, #e2e8f0);
    background: #fff;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
  }
`;
export const Input = styled.input`
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
`;
export const Footer = styled.div`
  padding: 0.7rem 0.6rem 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  border-top: 0.5px solid #e0e0e0;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const Body = styled.div`
  flex-grow: 1;
  overflow-y: auto;
`;

export const DragAndDropIconContainer = styled.div`
  cursor: ${(props) => (props.isDragging ? "grabbing" : "grab")};
  display: ${(props) => (props.shouldShow ? "flex" : "none")};
  align-items: center;
`;
