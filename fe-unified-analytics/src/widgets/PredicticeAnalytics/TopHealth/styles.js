import styled from 'styled-components';

export const TopHealthContainer = styled.div`
  background: #FFFFFF;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  height: 100%;
  border-radius: 1rem;
  /* border: 1.5px solid rgb(185, 169, 247); */
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
  overflow-y: auto;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid #F1F1F1;
  padding: 1rem;
  gap: 1rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
`;

export const MetricsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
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
`;

export const CardDescription = styled.div`
  font-size: 12px;
  color: #3D4759;
  font-weight: 400;
`;

export const CardTag = styled.div`
  display: inline-block;
  margin-top: 6px;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
`;
export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  img {
    width: 16px;
    height: 16px;
  }
`;

export const CardValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3D4759;
`;