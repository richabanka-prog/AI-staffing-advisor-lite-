import styled from "styled-components";

export const OptionContainer = styled.div`
  background: ${props => !!props.active ? "#E4E8FF" : "inherit"};
  padding: 0.8rem 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  border-radius: 0.4rem;
  position: relative;

  &:hover {
    background-color: #E4E8FF;
    border-radius: 0.4rem;
  }
`;

export const Text = styled.p`
  color: #3D4759;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;

  &:hover {
    color: #303F9F;
  }
`
export const DropdownDiv = styled.div`
  position: absolute;
  left: 100%;
  top: 0;
  border-radius: 6px;
  border: var(--State, 1px) solid var(--Neutral-300, #e2e6f1);
  opacity: var(--State, 1);
  background: var(--White, #fff);
  box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.12);
  width: max-content;
  max-height: 40vh;
  overflow-y: auto;
`;
export const DropdownTitle = styled.p`
  color: var(--Neutral-600, #6a7185);
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.25rem;
  padding: 0.75rem 1rem;
  cursor: auto;
`;
export const Separator = styled.div`
  height: 1px;
  background-color: #f4f5f7;
`;
export const DashboardDiv = styled.div`
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.25rem;
  margin: 0.75rem 1rem;
  display: flex;
  align-items: center;
  cursor: pointer;
  background-color: ${(props) => (props.selected ? "#DFE4FF" : "#FFFFFF")};
  padding: 0.5rem 0.75rem;
  margin: 0.5rem;
  border-radius: 0.25rem;

  &:hover {
    background-color: ${(props) => (props.selected ? "#DFE4FF" : "#EDF2F7")};
  }
`;
export const DashboardName = styled.span`
  color: ${(props) =>
    props.selected
      ? "var(--Neutral-800, #373F50)"
      : "var(--Neutral-600, #6A7185)"};
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 500;
  line-height: 1.25rem;
  margin-left: 0.5rem;
`;
