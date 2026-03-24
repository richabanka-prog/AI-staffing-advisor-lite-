import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  /* border: 1px solid #E2E8F0; */
  border-radius: 10px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const MetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 24px;
  width: 100%;
`;

export const MetricRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
`;

export const IconWrapper = styled.div`
  width: 24px;
  height: 24px;
  margin-top: 10px;
  color: #718096;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const MetricContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: ${(props) => (props.hasProgress ? "8px" : "0")};
`;

export const Value = styled.div`
  font-weight: 700;
  font-size: 24px;
  line-height: 1.5;
  color: #3d4759;
  width: 133px;
  height: 32px;
`;

export const Label = styled.div`
  font-weight: 400;
  font-size: 14px;
  line-height: 1.2;
  color: #3d4759;
`;

export const MetricDetails = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: #eff3f8;
  border-radius: 12px;
  overflow: hidden;
`;

export const Progress = styled.div`
  height: 100%;
  width: ${(props) => props.value}%;
  background-color: #102dd1;
  border-radius: 12px;
`;
