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
  background: linear-gradient(
    90deg,
    #e8eaf6 0%,
    #c5cae9 25%,
    #9fa8da 50%,
    #7986cb 75%,
    #5c6bc0 100%
  );
  color: #1a202c;
  font-size: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  padding: 0.5rem 1rem;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;
`;

export const AnalyticsLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #303f9f;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  white-space: nowrap;
  padding: 4px 6px;
  border-radius: 4px;

  &:hover {
    background: #eef2ff;
  }
`;
