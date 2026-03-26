import styled from "styled-components";

export const WithdrawalContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 24px 24px;
  border: 1px solid #e0e0e0;
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "2rem")};
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
`;
export const ChartContainer = styled.div``;

export const LegendsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-self: center;
  padding: 8px;
  background-color: #f7fafc;
  width: 100%;
  align-items: center;
  justify-content: center;
  border-radius: 3px;
`;
export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
export const LegendLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;
export const Bullet = styled.div`
  width: 10px;
  height: 3px;
  background-color: ${(props) => props.color};
`;
export const LegendValue = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;

export const ViewDetailsLink = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #303f9f;
  padding: 0;

  &:hover {
    text-decoration: underline;
  }
`;
