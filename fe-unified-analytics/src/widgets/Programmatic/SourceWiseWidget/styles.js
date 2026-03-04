import styled from "styled-components";

export const SourceWiseContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
  padding: 1rem 1.5rem;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const LegendsContainer = styled.div`
  display: flex;
  gap: 0.7rem;
`;
export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 17px;
  box-sizing: border-box;
`;
export const Legend = styled.div`
  height: 5px;
  width: 10px;
  background: ${(props) => props.legend};
`;
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #475467;
`;
