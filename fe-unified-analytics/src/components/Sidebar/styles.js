import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SidebarContainer = styled.div`
  width: 4rem;
  background: #fff;
  color: #e2e8f0;
  /* border-right: 1px solid #e2e8f0; */
  border-width: 0px, 1px, 0px, 0px;
  border-style: solid;
  border-color: #e2e8f0;
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  z-index: 2;
  position: absolute;
  height: 100%;

  // @media screen and ${devices.tablet} {
  //   display: none;
  // }
`;

export const LinkContainer = styled.div`
  position: relative;
  cursor: pointer;
`;

export const DropdownDiv = styled.div`
  position: absolute;
  left: 150%;
  top: 0rem;
  border-radius: 6px;
  border: var(--State, 1px) solid var(--Neutral-300, #e2e6f1);
  opacity: var(--State, 1);
  background: var(--White, #fff);
  box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.12);
  width: max-content;
`;

export const DropdownTitle = styled.p`
  color: var(--Neutral-600, #6a7185);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.25rem;
  margin: 0.75rem 1rem;
`;

export const Separator = styled.div`
  height: 1px;
  background-color: #f4f5f7;
`;

export const DashboardDiv = styled.div`
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.25rem;
  margin: 0.75rem 1rem;
  display: flex;
  align-items: center;
  cursor: pointer;
  background-color: ${(props) => (props.selected ? "#DFE4FF" : "#FFFFFF")};
  padding: 0.5rem 0.75rem;
  margin: 0.5rem;
  border-radius: ${(props) => (props.selected ? "0.25rem" : "0")};

  &:hover {
    background-color: ${(props) => (props.selected ? "#DFE4FF" : "F8F8F8")};
  }
`;

export const DashboardName = styled.span`
  color: ${(props) =>
    props.selected
      ? "var(--Neutral-800, #373F50)"
      : "var(--Neutral-600, #6A7185)"};
  font-size: 1rem;
  font-style: normal;
  font-weight: ${(props) => (props.selected ? 500 : 400)};
  line-height: 1.25rem;
  margin-left: 0.5rem;
`;
