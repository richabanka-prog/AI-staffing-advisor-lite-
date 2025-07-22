import styled, { css } from 'styled-components';

export const Container = styled.div`
  background: #FFFFFF;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  height: 100%;
  border: 1.5px solid #B9A9F7;
  border-radius: 1rem;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;
export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  color: #4A5568;
  font-size: 0.8rem;
  font-weight: 400;

  span {
    font-style: italic;
  }
`;

export const TabsRow = styled.div`
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  max-width: 30vw;
  padding-bottom: 1rem;
`;

export const Tab = styled.button`
  background: none;
  font-size: 12px;
  font-weight: 500;
  color: #3D4759;
  padding: 2px 12px;
  border-radius: 100px;
  border: 1px solid #E2E8F0;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  white-space: nowrap;
    ${({ selected }) => selected && css`
      background:#E8EAF6;
      color: #3B5BDB;
      font-weight: 600;
    `}
    .tab-count {
    color: #B0B0B0;
    font-size: 13px;
    margin-left: 2px;
  }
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
  align-items: flex - start;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #F1F1F1;
  padding: 1rem;
  gap: 1rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
  position: relative;
  cursor: pointer;
`;

export const CardIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  ${({ type }) => type === 'Critical' && css`background: #FFEBEE;`}
  ${({ type }) => type === 'Conversion drop' && css`background: #FFF3E0;`}
  ${({ type }) => type === 'Quick wins' && css`background: #E8F5E9;`}
`;

export const CardContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const CardTitle = styled.div`
  font-size: 14px;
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
  background: ${({ color }) => {
    if (color === 'Critical') return '#FFEBEE';
    if (color === 'Conversion drop') return '#FFF3E0';
    if (color === 'Quick wins') return '#E8F5E9';
    return '#F4F8FF';
  }
  };
  color: ${({ color }) => {
    if (color === 'Critical') return '#D32F2F';
    if (color === 'Conversion drop') return '#F57C00';
    if (color === 'Quick wins') return '#388E3C';
    return '#3B5BDB';
  }
  };
`;
