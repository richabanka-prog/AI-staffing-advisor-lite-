import styled from "styled-components";
import { SearchBoxContainer } from "../../../../components/common/SearchBox/styles";
import { ThContainer } from "../../../../components/common/Th/styles";
import { EmptyContainer } from "../../../../components/common/DataTable/styles";

export const ImpactedJobsContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  /* height: 100%; */
  /* overflow: auto; */
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: start;
  /* justify-content: space-between; */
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
  border-top: none;
  flex: 1;
  height: 100%;
  /* overflow: auto; */
  border-top: none;

  ${ThContainer} {
    white-space: nowrap;
  }

  ${EmptyContainer} {
    min-height: 40vh;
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
`;
export const JobTitleText = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #101828;
`;
export const JobTitleSubText = styled.div`
  font-size: 14px;
  color: #475467;
  font-weight: 400;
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

  /* Ensure SearchBox can have custom width */
  ${SearchBoxContainer} {
    flex: 0 0 auto; /* Don't grow or shrink, use natural size */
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
