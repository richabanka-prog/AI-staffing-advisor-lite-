import styled from "styled-components";
import { SearchBoxContainer } from "../../../../components/common/SearchBox/styles";
import { ThContainer } from "../../../../pages/PredictiveAnalytics/UAComponents/SATh/styles";
import { EmptyContainer } from "../../../../pages/PredictiveAnalytics/UAComponents/SADataTable/styles";

export const ImpactedJobsContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: start;
  gap: 20px;
  flex-direction: column;
  position: relative;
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

export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6a7185;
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

export const SubHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  width: 100%;

  ${SearchBoxContainer} {
    flex: 1 1 auto;
  }
`;

export const PerformanceButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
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
