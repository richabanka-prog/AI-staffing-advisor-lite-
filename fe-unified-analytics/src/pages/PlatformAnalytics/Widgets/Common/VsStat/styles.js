import styled from "styled-components";

export const StatWithListWidgetContainer = styled.div`
  background: #ffffff;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  flex: 1;
`;

export const StatsContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
`;

export const StatContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
`;

export const Stat = styled.span`
  font-size: 32px;
  font-weight: 700;
  white-space: nowrap;
  color: ${(props) => props.color || "#3D4759"};
`;

export const StatText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.color || "#718096"};
`;

export const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const ListTitle = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #3d4759;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ListItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.3rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const ListLabel = styled.span`
  font-size: 14px;
  color: #718096;
  font-weight: 500;
  flex: 1;
`;

export const ListValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.color};
`;
