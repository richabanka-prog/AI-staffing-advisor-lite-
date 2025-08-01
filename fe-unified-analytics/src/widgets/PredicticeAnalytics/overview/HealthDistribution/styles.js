import styled from "styled-components";

export const HealthDistributionContainer = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1rem"};
  flex: 1;
  height: 100%;
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid #E2E8F0;
  margin-bottom: 1rem;
`;
export const Info = styled.p`
  font-size: 14px;
  color: #3D4759;
  font-weight: 400;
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
export const Body = styled.div`
  flex: 1;
  height: 100%;
`;
export const ChartContainer = styled.div`
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
export const Footer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`
export const Legend = styled.div`
  /* width: 20%; */
  /* height: 2rem; */
  background: linear-gradient(90deg, #FA5959 0%, #FEC296 50.34%, #85CB8B 100%);
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  padding: 0.5rem 1rem;
`