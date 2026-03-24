import styled from "styled-components";

export const JobHealthDistributionContainer = styled.div`
  background: #ffffff;
  /* border: 1px solid #E2E8F0; */
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1rem")};
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
`;
export const ChartContainer = styled.div``;
export const Footer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const Legend = styled.div`
  /* width: 20%; */
  /* height: 2rem; */
  background: linear-gradient(90deg, #fa5959 0%, #fec296 50.34%, #85cb8b 100%);
  /* background: linear-gradient(90deg, #7781E8 0%, #D6D9F8 100%); */
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  padding: 0.5rem 1rem;
`;
