import styled, { css } from 'styled-components';
import { Base } from '../../../../components/common/Switch/styles';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  height: calc(100% - 5rem);
`;
export const TopHeader = styled.div`
  
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`;

export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #E2E8F0;
`;

export const RightContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding-right: 1rem;
  flex: 1;

  ${Base} {
    background-color: #C5CAE9;
  }
`;

export const TabsRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const Tab = styled.button`
  background: none;
  font-size: 14px;
  font-weight: 500;
  color: #3D4759;
  padding: 4px 12px;
  // border-radius: 100px;
  // border: 1px solid #E2E8F0;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  white-space: nowrap;
    ${({ selected }) => selected && css`
      // background:#C5CAE9;
      color: #303F9F;
      font-weight: 600;
      border-bottom: 2px solid #303F9F;
    `}
    .tab-count {
    color: #B0B0B0;
    font-size: 13px;
    margin-left: 2px;
  }
`;

export const EmptyContainer = styled.div`
  min-height: 70vh;
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Body = styled.div`
background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
  min-height: 60vh;
  overflow-y: auto;
  border: 1px solid #E2E8F0;
  border-radius: 1rem;
  padding: 1rem;
  overflow-y: hidden;

`;

export const CardList = styled.div`
  
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow-y: auto;
  

`;

export const Card = styled.div`
  display: flex;
  flex-direction: ${({ isTangible }) => isTangible ? "column" : "row"};
  align-items: flex-start;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #F1F1F1;
  gap: 1rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
  position: relative;
  cursor: pointer;
`;
export const CardWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  flex: 1;
  padding: 1rem;
  width: 100%;
`;
export const CardIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  background: ${({ bgColor }) => bgColor};
`;

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const CardTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3D4759;
`;

export const CardDescription = styled.div`
  font-size: 14px;
  color: #3D4759;
  font-weight: 400;
`;

export const CardTag = styled.div`
  display: inline-block;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
  white-space: nowrap;
`;


export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TangibleHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #E4E8FF;
  padding: 0.5rem;
  border-radius: 12px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  flex: 1;
  width: 100%;
`;

export const TangibleTitle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #3D4759;
`;

export const ImmediateTag = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 2px 10px;
  border-radius: 12px;
  border: 1px solid #C5CAE9;
  font-size: 12px;
  font-weight: 500;
  background: #E8EAF663;
  color: #303F9F;
  white-space: nowrap;
`