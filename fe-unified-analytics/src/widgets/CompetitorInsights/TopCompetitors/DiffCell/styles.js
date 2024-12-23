const { default: styled } = require("styled-components");

export const DiffCellContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

export const DiffContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
`;

export const DiffValue = styled.div`
  font-size: 0.8rem;
  color: ${props => props.isPositive ? "#388E3C" : "#D32F2F"};
  font-weight: 400;
`;

export const Value = styled.div`
  color: #3D4759;
  font-size: 0.9rem;
  font-weight: 400;
`;
