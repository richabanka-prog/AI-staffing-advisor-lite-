import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #fff;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  padding-bottom: 1rem;
`;
export const Header = styled.div`
  display: flex;
  padding: 16px 24px;
`;
export const Content = styled.div`
  display: flex;
`;
export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  border: 1px solid #e2e8f0;
`;
export const SectionHeader = styled.div`
  font-size: 16px;
  font-weight: 600;
  /* border-right: 1px solid #E2E8F0; */
  background: #f7fafc;
  padding: 0.5rem 1.5rem;
  text-transform: uppercase;
  color: #718096;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
`;
export const Body = styled.div`
  display: flex;
  flex: 1;
  height: 100%;
  padding-right: 2rem;
  min-height: 10rem;
`;
export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const ChartContainer = styled.div`
  width: 100%;
`;
export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const Bullet = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${({ color }) => color};
`;
export const LegendText = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
`;
