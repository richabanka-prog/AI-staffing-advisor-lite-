import styled from "styled-components";

export const Container = styled.div`
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    font-size: 1.2em;
    margin: 0;
  }
`;

export const ActionRequired = styled.div`
  background-color: #f8d7da;
  color: #721c24;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 0.9em;
`;

export const RiskLevel = styled.div`
  margin: 20px 0;
`;

export const RiskLevelText = styled.div`
  color: #252f3f;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`;

export const RiskDescription = styled.div`
  color: #4b5563;
  font-size: 13px;
  font-weight: 400;
  line-height: 24px;
`;

export const RiskInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ProgressBarContainer = styled.div`
  background-color: #eee;
  border-radius: 10px;
  overflow: hidden;
  height: 10px;
  margin: 10px 0;
`;

export const ProgressBar = styled.div`
  background-color: ${({ color }) => color};
  width: ${({ width }) => width}%;
  height: 100%;
  transition: width 0.3s ease;
`;

export const PageCount = styled.div`
  font-size: 1.1em;
  text-align: right;
  color: ${({ color }) => color};
  font-weight: 600;
  line-height: 20px;
`;
