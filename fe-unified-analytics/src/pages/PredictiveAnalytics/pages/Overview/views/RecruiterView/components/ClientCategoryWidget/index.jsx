import React from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3D4759;
  margin-bottom: 0.75rem;
`;

const MetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  flex: 1;
  padding-left: 2.5rem;
`;

const MetricRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const MetricContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
  height: 68px;
`;

const MetricLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #718096;
  font-family: "San Francisco";
`;

const MetricValue = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #3D4759;
  font-family: "San Francisco";
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94A3B8;
  font-size: 14px;
`;

const ClientCategoryWidget = ({ data }) => {
  const parsedData = data?.[0];

  if (!parsedData) {
    return (
      <WidgetContainer>
        <Title>Orders overview</Title>
        <EmptyState>No data available</EmptyState>
      </WidgetContainer>
    );
  }

  const primaryClient = parsedData["Primary Client"] || 'N/A';
  const primaryJobCategory = parsedData["Primary Job Category"] || 'N/A';

  const metrics = [
    {
      label: 'Primary clients',
      value: primaryClient,
      icon: 'calendar-fill',
      iconColor: '#64748B',
      bgColor: '#F1F5F9',
      width: 22,
      height: 22
    },
    {
      label: 'Primary Order category',
      value: primaryJobCategory,
      icon: 'target',
      iconColor: '#64748B',
      bgColor: '#F1F5F9',
      width: 22,
      height: 22
    }
  ];

  return (
    <WidgetContainer>
      <Title>Orders overview</Title>
      <MetricsContainer>
        {metrics.map((metric, index) => (
          <MetricRow key={index}>
              <Icon 
                name={metric.icon} 
                width={metric.width} 
                height={metric.height}
                style={{ color: metric.iconColor }}
              />
            <MetricContent>
              <MetricLabel>{metric.label}</MetricLabel>
              <MetricValue>{metric.value}</MetricValue>
            </MetricContent>
          </MetricRow>
        ))}
      </MetricsContainer>
    </WidgetContainer>
  );
};

export default ClientCategoryWidget;