import styled from 'styled-components';

export const TopHealthContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  height: 100%;
  border-radius: 1rem;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;
export const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid #E2E8F0;
  flex: 1;
  width: 100%;
  padding: 0.5rem 0.8rem 0 0.8rem;
`;

export const Tab = styled.button`
  font-size: 14px;
  padding: 0.5rem 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${props => props.isActive ? '#303F9F' : '#3D4759'};
  font-weight: ${props => props.isActive ? '600' : '400'};
  border-bottom: ${props => props.isActive ? '2px solid #303F9F' : 'none'};
`;

export const ColumnHeaders = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`;

export const ColumnHeader = styled.div`
  flex: 1;
  font-size: 12px;
  font-weight: 400;
  color: #1A202C;
  /* width: 15%; */
  text-align: left;

  &:first-child {
    text-align: left;
    flex: 2;
    padding-left: 1rem;
  }
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
  padding: 16px;
  /* overflow-y: auto; */
`;
export const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
  padding: 0 0.1rem;
  margin-bottom: 4rem;
  overflow-y: auto;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-radius: 12px;
  border: 1px solid #F1F1F1;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
  cursor: pointer;
  margin:4px;

  &:hover {
    border: 1.5px solid #E2E8F0;
    transform: scale(1.01);
    box-shadow: 0 5px 10px rgba(16, 30, 54, 0.04);
  }
`;

export const MetricsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 3;
`;

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const CardTitle = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: #3D4759;
  text-transform: capitalize;
  white-space: break-spaces;
  word-break: break-word;
  padding-right: 1rem;
`;

export const CardDescription = styled.div`
  font-size: 12px;
  color: #3D4759;
  font-weight: 400;
`;

export const CardTag = styled.div`
  display: inline-block;
  margin-top: 6px;
  padding: 0.5rem 1rem;
  border-radius: 0 0 8px 8px;
  font-size: 14px;
  font-weight: 500;
  /* align-self: flex-start; */
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
  flex: 1;
  width: 100%;
`;
export const CardHeader = styled.div`
  display: flex;
  /* flex-direction: column; */
  /* gap: 0.5rem; */
  padding: 1rem;
  flex: 2;
  justify-content: center;
`;

export const CardValueContainer = styled.div`
  display: flex;
  align-items: center;
  /* justify-content: flex-end; */
  gap: 6px;

  img {
    width: 16px;
    height: 16px;
  }
`;

export const CardValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3D4759;
  white-space: nowrap;
`;