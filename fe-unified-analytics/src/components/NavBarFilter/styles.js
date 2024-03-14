import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const NavbarFilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  position: relative;

  @media screen and ${devices.mobile} {
    .Navbar__dropdown {
      display: none;
    }
  }
`;
export const NavbarTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  @media screen and ${devices.mobile} {
    display: none;
  }
`

export const SelectionText = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #929AAF;
`
export const LabelContainer = styled.div`
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: #E2E6F1;

  .SelectView__arrow {
    transform: ${props => props.isOpen ? "rotate(90deg)" : "rotate(270deg)"};
  }
`

export const MultiSelectDropdownContainer = styled.div`
  display: contents;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;

export const MultiSelectDropdownContainerMobileView = styled.div`
  display: none;

  @media screen and ${devices.mobile} {
    display: block;
  }
`;

export const DropdownButton = styled.button`
  overflow: hidden;
  color: #fff;
  text-overflow: ellipsis;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  border: none;
  background: transparent;
  cursor: pointer;

  @media screen and ${devices.mobile} {
    margin-left: 2rem;
    margin-right: 2rem;
    display: flex;
    align-items: center;
  }
`;

export const DropdownSearch = styled.div`
  margin-top: 2rem;
  padding: 0.6rem 1rem;
  border-radius: 4px;
  border: 1px solid var(--Neutral-300, #e2e6f1);
  display: flex;
  align-items: center;
  background-color: #ffffff;
  margin-top: 1rem input {
    color: #4a5568;
  }

  input::placeholder {
    color: #9fa6b2;
    font-size: 0.9rem;
  }

  .SearchImg {
    width: 14px;
    height: 14px;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9rem;
`;

export const DropdownOptionsContainer = styled.div`
  display: flex;
  padding: 0.75rem;
  padding-left: 0;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 0.5rem;
  border-radius: 0.25rem;
  box-shadow: 0px -4px 5px 0px rgba(0, 0, 0, 0.01) inset;
  background-color: white;
  margin-top: 1rem;
`;

export const BreadCrumbContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const BreadCrumbText = styled.span`
  color: var(--Plain-Gray-700, #374151);
  font-style: normal;
  font-weight: 700;
  font-size: 1rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  word-break: break-all;
`;

export const EntityTextContainer = styled.div`
  color: var(--Neutral-600, #6a7185);
  font-weight: 400;
  padding: 0.25rem 1.5rem;
`;

export const DropdownOptionListContainer = styled.div`
  width: 100%;
  padding: 0.25rem 0.75rem;
  height: 220px;
  overflow-y: scroll;
`;

export const DropdownOption = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;
  padding: 0.25rem 0.75rem;
  cursor: pointer;
  background-color: ${(props) =>
    props.isSelected ? "rgba(170, 178, 232, 0.50);" : "initial"};
  border-radius: ${(props) => (props.isSelected ? "0.25rem" : "0")};
`;

export const DropdownLabel = styled.span`
  color: var(--Plain-Gray-700, #374151);
  font-weight: 400;
`;

export const ApplyButton = styled.button`
  border-radius: 0.25rem;
  background: var(--Primary-700, #202a76);
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: none;
  color: var(--White, #fff);
  border: none;
  margin-top: 2rem;
  margin-bottom: 1rem;
  cursor: pointer;
`;

export const NavbarDashboardName = styled.span`
  font-weight: 500;
  font-size: 1rem;
  color: #ffffff;
  line-height: 1.25rem;
`;

export const DropdownButtonText = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;
`;