import styled from "styled-components";
import { ThContainer } from "../../../components/common/Th/styles";
import { EmptyContainer } from "../../../components/common/DataTable/styles";

export const TableContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  height: 100%;
  overflow: auto;
  flex: 1;
  border-radius: 1rem;
`;

export const Header = styled.div`
  display: flex;
  align-items: start;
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
  align-items: start;
  justify-content: space-between;
  width: 100%;
  gap: 0.5rem;
`;

export const TitleTooltipContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  align-items: center;
`;

export const HeaderContainer = styled.div`
  display: flex;
  align-items: start;
  gap: 4px;
  flex-direction: column;
  position: relative;
  width: 100%;
`;

export const TableWrapper = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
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
`

export const CategoryText = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #101828;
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
  color: #3D4759;
  font-weight: 500;
  line-height: 18px;
`;

export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6A7185;
`

export const Subtitle = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #718096;
`;

export const EmptyWidgetContainer = styled.div`
  min-height: 20vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BottomNoteContainer = styled.div`
 display: flex;
 height: 56px;
 padding: 4px 8px;
 align-items: center; 
 gap: 8px;
 border-radius: 4px;
 background: #F4F5FB;
`;

export const BottomNoteText = styled.p`
  color: #3D4759;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;