import styled from "styled-components";
import { SearchBoxContainer } from "../../../../components/common/SearchBox/styles";
import { ThContainer } from "../../../../pages/PredictiveAnalytics/UAComponents/SATh/styles";
import { EmptyContainer } from "../../../../pages/PredictiveAnalytics/UAComponents/SADataTable/styles";

export const BreakdownTableContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  gap: 1rem;
  /* height: 100%;
  overflow: auto; */
  flex: 1;

  ${SearchBoxContainer} {
    width: 80%;
  }
`;
export const Header = styled.div`
  display: flex;
  align-items: start;
  /* justify-content: space-between; */
  gap: 20px;
  flex-direction: column;
  position: relative;
`;

export const SubHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
`;

export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-radius: 8px;
  overflow: hidden;
  flex: 1;
  height: 100%;

  ${ThContainer} {
    white-space: nowrap;
    padding: 0 !important;
    min-height: unset !important;
  }

  ${EmptyContainer} {
    min-height: 40vh;
  }

  td {
    padding: 16px 12px !important;
  }

  th {
    padding: 24px 12px !important;
  }

  th:first-child {
    padding: 12px !important;
  }

  tbody tr:hover td {
    background-color: #f7fafc !important;
  }
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
  margin-top: 1rem;
`;

export const Tag = styled.div`
  display: inline-block;
  margin-top: 6px;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
  white-space: nowrap;
`;

// Order purpose chips: Hiring / Sourcing (#3D5AFE) + Evergreen (#388E3C).
// body2Medium typography, 8px radius, 1px #E2E8F0 border, 8px/4px padding.
export const OrderPurposeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const OrderPurposeChip = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 4px 8px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: ${({ color }) => color || "#3d5afe"};
`;

export const JobTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  max-width: 350px;
`;
export const JobTitleText = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #101828;
`;
export const JobTitleSubText = styled.div`
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-size: 12px;
  line-height: 18px;
  color: #718096;
  font-weight: 400;
  text-transform: capitalize;
`;
export const EmailText = styled.div`
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-size: 12px;
  line-height: 18px;
  color: #718096;
  font-weight: 400;
  text-transform: none;
  /* Keep the email to a single line; truncate with an ellipsis when it overflows
     so the copy button beside it stays visible. */
  max-width: 180px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
export const OrderLink = styled.a`
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #303f9f;
  cursor: pointer;
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`;
export const OrderSubRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
export const CopyIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  padding: 2px;
  cursor: pointer;
  color: #303f9f;
  border-radius: 4px;

  &:hover {
    color: #303f9f;
    background: #eff6ff;
  }
`;
export const FillProbability = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;
export const TextContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;
export const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #eff3f8;
  border-radius: 12px;
  overflow: hidden;
`;

export const Progress = styled.div`
  height: 100%;
  width: ${(props) => props.width}%;
  background-color: ${(props) => props.color};
  border-radius: 12px;
`;

export const HeaderTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: start;
`;
export const HeaderTitleText = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  line-height: 20px;
`;
export const HeaderTitleSubText = styled.div`
  font-size: 12px;
  color: #3d4759;
  font-weight: 500;
  line-height: 18px;
`;
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6a7185;
`;
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: 1rem;
  width: 20rem;
  padding: 1rem 1.2rem;
  z-index: 2;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  right: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;
export const InfoText = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #718096;
`;

export const IssueTagsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
`;
export const IssueTag = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-size: 10px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
  background: #e2e8f0;
  color: #1a202c;
`;
export const IssueOverflowTag = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-size: 10px;
  font-weight: 400;
  line-height: 16px;
  background: #e2e8f0;
  color: #1a202c;
  cursor: pointer;
`;

export const IssuesFilterWrapper = styled.div`
  position: relative;
`;
export const IssuesFilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #ffffff;
  color: #374151;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: #f9fafb;
  }

  svg {
    width: 12px;
    height: 12px;
    transition: transform 0.2s;
    transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0)")};
  }
`;
export const IssuesDropdown = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  min-width: 220px;
  max-height: 400px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 10;
  padding: 8px 0;
`;
export const IssuesListContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  max-height: 300px;
`;
export const IssuesDropdownTitle = styled.div`
  padding: 8px 16px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  border-bottom: 1px solid #e2e8f0;
`;
export const IssueCheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  color: ${({ $isSelected }) => ($isSelected ? "#1E6FD9" : "#374151")};
  background: ${({ $isSelected }) => ($isSelected ? "#EFF6FF" : "transparent")};

  &:hover {
    background: #f9fafb;
  }

  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #1e6fd9;
    cursor: pointer;
  }
`;
export const IssuesDropdownDone = styled.button`
  display: block;
  width: calc(100% - 32px);
  margin: 8px 16px 4px;
  padding: 6px 12px;
  border: none;
  border-top: 1px solid #e2e8f0;
  background: transparent;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  padding-top: 12px;

  &:hover {
    color: #1e6fd9;
  }
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #ffffff;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: #f9fafb;
  }
`;

export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;
  padding: 0 0.6rem;
  margin-top: 1rem;
`;
export const PageSizeSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #374151;
  font-weight: 400;

  select {
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 2px 6px;
    font-size: 13px;
    color: #374151;
    background: #fff;
    cursor: pointer;
    outline: none;
  }
`;
export const PageInfo = styled.span`
  font-size: 13px;
  color: #374151;
  font-weight: 400;
`;
export const PageButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  background: #ffffff;
  padding: 4px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.4 : 1)};

  &:hover:not(:disabled) {
    background: #f9fafb;
  }
`;
export const SelectedIssueTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  background: #eff6ff;
  color: #1e6fd9;
`;
