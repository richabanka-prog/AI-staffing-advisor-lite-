import React, { useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";
import mockDataManager from "../../../../../../../../mockData/mockDataManager.json";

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

const PerformanceOverviewWidget = ({ managerData, companyBenchmarks }) => {
  const avgTTF = managerData?.full_metrics?.avg_predicted_ttf || 0;
  const avgFillProb = (managerData?.full_metrics?.avg_fill_probability || 0) * 100;
  const avgRiskScore = managerData?.full_metrics?.avg_risk_score || 0;
  
  const companyAvgTTF = companyBenchmarks?.avg_predicted_ttf || 0;
  const companyAvgFillProb = (companyBenchmarks?.avg_fill_probability || 0) * 100;
  
  // Calculate company average risk score
  const companyAvgRiskScore = useMemo(() => {
    const totalHighRiskOrders = mockDataManager.managers.reduce((sum, manager) => {
      return sum + (manager.full_metrics?.high_risk_orders || 0);
    }, 0);
    
    const totalOrders = companyBenchmarks?.total_orders || 1;
    return totalHighRiskOrders / totalOrders;
  }, [companyBenchmarks]);

  const metrics = [
    {
      label: 'Avg time to fill',
      value: `${avgTTF.toFixed(1)} days`,
      companyAvg: `Company Avg: ${companyAvgTTF.toFixed(0)} days`,
      icon: 'target',
      iconColor: '#6366F1',
      bgColor: '#fff'
    },
    {
      label: 'Fill probability',
      value: `${avgFillProb.toFixed(1)}%`,
      companyAvg: `Company Avg: ${companyAvgFillProb.toFixed(1)}%`,
      icon: 'cpa',
      iconColor: '#8B5CF6',
      bgColor: '#F7FAFC'
    },
    {
      label: 'Avg risk score',
      value: Math.round(avgRiskScore * 100),
      companyAvg: `Company Avg: ${(companyAvgRiskScore * 100).toFixed(1)}%`,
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

