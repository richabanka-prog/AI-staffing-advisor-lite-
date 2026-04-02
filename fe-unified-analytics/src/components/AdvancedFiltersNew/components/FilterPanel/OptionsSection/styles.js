import styled from "styled-components";
import { SearchBoxContainer } from "../../../../common/SearchBox/styles";

const Section = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
`;

export const OptionsSection = styled(Section)`
  display: flex;
  flex-direction: column;
  width: 20rem;
  min-width: 20rem;
  max-width: 20rem;
`;

export const SectionHeader = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #718096;
  margin-bottom: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const OptionsHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  padding: 0 0.75rem;
`;

export const OptionsSearchWrap = styled.div`
  flex: 1;
  min-width: 0;
  ${SearchBoxContainer} {
    border-radius: 0.25rem;
  }
`;

export const OptionsList = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-height: 16rem;
  max-height: 16rem;
  overflow: auto;
  padding: 0 0.75rem 0.75rem 0.75rem;
`;

export const OptionCheckboxRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
  font-weight: 400;
  color: #3d4759;
  background-color: ${({ selected }) => (selected ? "#EFF3F8" : "transparent")};
  border-radius: 0.3rem;
  cursor: pointer;
  min-width: 0;

  &:hover {
    background-color: #f3f4f6;
  }

  input {
    cursor: pointer;
    width: 1rem;
    height: 1rem;
    accent-color: #3f51b5;
    flex-shrink: 0;
  }
`;

export const OptionLabelWrap = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 0.35rem;
  min-width: 0;
  justify-content: space-between;
`;

export const OptionLabel = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  color: #373f50;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`;

export const EmptyOptions = styled.div`
  padding: 1.5rem 0.75rem;
  font-size: 0.875rem;
  color: #9ca3af;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`;

export const Banner = styled.div`
  border: 1px solid #edf2f7;
  background-color: #f7fafc;
  padding: 0.5rem 0.75rem;
  color: #6b7280;
  font-weight: 400;
  font-size: 0.7rem;
  margin-top: 0.5rem;
`;
