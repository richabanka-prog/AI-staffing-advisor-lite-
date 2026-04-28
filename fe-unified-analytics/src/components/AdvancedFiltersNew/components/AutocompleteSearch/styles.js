import styled from "styled-components";
import { SearchBoxContainer } from "../../../common/SearchBox/styles.js";

export const AutocompleteContainer = styled.div`
  box-shadow: 0px 8px 10px 0px #00000024;
  border-radius: 0.6rem;
  background-color: #ffffff;
  min-height: 40vh;
  max-height: 60vh;
  width: 20rem;
  min-width: 20rem;
  max-width: 20rem;
  display: flex;
  flex-direction: column;
  cursor: default;

  .Close_Icon {
    cursor: pointer;

    &:hover {
      transform: scale(1.1);
    }
  }
`;

export const Header = styled.div`
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
`;

export const Title = styled.span`
  color: #3d4759;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`;

export const Body = styled.div`
  min-height: 30vh;
  max-height: ${(props) => (props.isPublisher ? "30vh" : "none")};
  padding: 0.75rem 1rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
`;

export const Footer = styled.div`
  padding: 1.2rem 1rem;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};

  &:hover {
    background-color: #f9fafb;
  }
`;

export const Submit = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: #3f51b5;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
`;

export const Banner = styled.div`
  border: 1px solid #edf2f7;
  background-color: #f7fafc;
  padding: 0.8rem;
  color: #6b7280;
  font-weight: 400;
  font-size: 0.7rem;
`;

export const ControlsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const SearchWrap = styled.div`
  flex: 1;
  min-width: 0;

  ${SearchBoxContainer} {
    border-radius: 0.25rem;
  }
`;

export const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-height: 12rem;
  overflow-y: auto;
`;

export const OptionRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: 0.3rem;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 400;
  color: #3d4759;
  background-color: ${({ selected }) => (selected ? "#EFF3F8" : "transparent")};

  &:hover {
    background-color: #edf2f7;
  }

  input {
    width: 1rem;
    height: 1rem;
    cursor: pointer;
    accent-color: #3f51b5;
    flex-shrink: 0;
  }
`;

export const OptionLabelWrap = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.35rem;

  span {
    overflow-wrap: break-word;
    word-break: break-word;
  }
`;

export const EmptyState = styled.div`
  min-height: 12rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9fa6b2;
  font-size: 0.9rem;
  text-align: center;
  padding: 0 0.5rem;
`;
