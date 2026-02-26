import React from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const Title = styled.div`
  font-size: 16px;
  padding: 24px;
  font-weight: 600;
  color: #3D4759;
`;

const MetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const MetricRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  border-bottom: ${props => props.showBorder ? '1px solid #E5E7EB' : 'none'};
  padding: 12px 24px;
`;

const MetricContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
`;

const MetricLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #3D4759;
`;

const CompanyAvg = styled.div`
  font-size: 12px;
  color: #64748B;
`;

const MetricValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #3D4759;
  margin-left: auto;
  white-space: nowrap;
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #64748B;
  font-size: 14px;
`;

const PerformanceOverviewWidget = ({ data }) => {
  const parsedData = data?.[0];

  if (!parsedData) {
    return (
      <WidgetContainer>
        <Title>Performance overview</Title>
        <EmptyState>No data available</EmptyState>
      </WidgetContainer>
    );
  }

  const avgTTF = parseFloat(parsedData["Avg Time to Fill"]) || 0;
  const avgFillProb = parseFloat(parsedData["Fill Probability"]) * 100 || 0;
  const avgRiskScore = parseFloat(parsedData["Avg Risk Score"]) * 100 || 0;
  
  const companyAvgTTF = parseFloat(parsedData["Company Avg Time to Fill"]) || 0;
  const companyAvgFillProb = parseFloat(parsedData["Company Fill Probability"]) * 100 || 0;
  const companyAvgRiskScore = parseFloat(parsedData["Company Avg Risk Score"]) * 100 || 0;

  const metrics = [
    {
      label: 'Avg time to fill',
      value: `${Math.round(avgTTF)} days`,
      companyAvg: `Benchmark : ${Math.round(companyAvgTTF)} days`,
      icon: 'target',
      iconColor: '#6366F1',
      bgColor: '#fff'
    },
    {
      label: 'Fill probability',
      value: `${parseFloat(avgFillProb?.toFixed(1))}%`,
      companyAvg: `Benchmark : ${parseFloat(companyAvgFillProb?.toFixed(1))}%`,
      icon: 'cpa',
      iconColor: '#8B5CF6',
      bgColor: '#F7FAFC'
    },
    {
      label: 'Avg risk score',
      value: `${avgRiskScore?.toFixed(0)}%`,
      companyAvg: `Benchmark : ${companyAvgRiskScore?.toFixed(1)}%`,
      icon: 'cpc',
      iconColor: '#F59E0B',
      bgColor: '#fff'
    }
  ];

  return (
    <WidgetContainer>
      <Title>Performance overview</Title>
      <MetricsContainer>
        {metrics.map((metric, index) => (
          <MetricRow key={index} showBorder={index < metrics.length - 1} style={{ backgroundColor: metric.bgColor }}>
            <Icon 
              name={metric.icon} 
              width={24} 
              height={24}
              style={{ color: metric.iconColor }}
            />
            <MetricContent>
              <MetricLabel>{metric.label}</MetricLabel>
              <CompanyAvg>{metric.companyAvg}</CompanyAvg>
            </MetricContent>
            <MetricValue>{metric.value}</MetricValue>
          </MetricRow>
        ))}
      </MetricsContainer>
    </WidgetContainer>
  );
};

export default PerformanceOverviewWidget;