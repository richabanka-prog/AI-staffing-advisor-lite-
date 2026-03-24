import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border-radius: 8px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const MetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  padding-left: 1rem;
`;

export const MetricSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const MetricLabel = styled.div`
  font-weight: 500;
  font-size: 14px;
  line-height: 1.43;
  color: #3d4759;
`;

export const MetricContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const MetricHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const MetricValue = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Value = styled.span`
  font-family: "SF Pro Text", sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 1.4;
  color: #3d4759;
`;

export const Change = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: "SF Pro Text", sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.5;
  color: #718096;

  img {
    width: 8.33px;
    height: 4.17px;
  }
`;

export const Status = styled.span`
  font-weight: 500;
  font-size: 14px;
  line-height: 1.43;
  color: ${(props) => props.color};
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #eff3f8;
  border-radius: 12px;
  overflow: hidden;
`;

export const Progress = styled.div`
  height: 100%;
  width: ${(props) => props.width}%;
  background-color: ${(props) => props.color};
  border-radius: 12px;
`;

export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: 1rem;
  /* width: 22rem; */
  padding: 0.5rem 1rem;
  z-index: 2;
  background-color: #ffffff;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
`;
