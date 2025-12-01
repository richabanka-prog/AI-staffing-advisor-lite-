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

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background-color: ${props => props.bgColor || '#F3F4F6'};
  flex-shrink: 0;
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
  color: #3D4759;
`;

const MetricValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #3D4759;
  line-height: 1;
`;

const SubText = styled.div`
  font-size: 12px;  
  color: #64748B;
`;

const OrdersOverviewWidget = ({ managerData, companyBenchmarks }) => {
  const totalOrders = managerData?.team_overview?.total_orders || 0;
  const highRiskPct = (managerData?.key_metrics?.high_risk_percentage || 0) * 100;
  const companyHighRiskPct = (companyBenchmarks?.company_high_risk_pct || 0) * 100;

  const metrics = [
    {
      label: 'Total active orders',
      value: totalOrders.toLocaleString(),
      subText: '',
      icon: 'calendar-filled',
      iconColor: '#6366F1',
      bgColor: '#EEF2FF',
      width: 22,
      height: 22
    },
    {
      label: 'High risk orders',
      value: `${highRiskPct.toFixed(1)}%`,
      subText: `Company Avg: ${companyHighRiskPct.toFixed(1)}%`,
      icon: 'target',
      iconColor: '#DC2626',
      bgColor: '#FEF2F2',
      width: 24,
      height: 24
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
              {metric.subText && <SubText>{metric.subText}</SubText>}
            </MetricContent>
          </MetricRow>
        ))}
      </MetricsContainer>
    </WidgetContainer>
  );
};

export default OrdersOverviewWidget;

