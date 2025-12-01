import React, { useMemo } from "react";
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
  gap: 1.5rem;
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

const RecruiterOverviewWidget = ({ managerData, companyBenchmarks }) => {
  const activeRecruiters = managerData?.team_overview?.num_recruiters || 0;
  const avgOrdersPerRecruiter = managerData?.team_overview?.avg_orders_per_recruiter || 0;
  const companyAvgOrders = companyBenchmarks?.avg_orders_per_recruiter || 0;

  // Count overloaded recruiters from bandwidth_distribution
  const overloadedRecruiters = useMemo(() => {
    return managerData?.full_metrics?.bandwidth_distribution?.counts?.overloaded || 0;
  }, [managerData]);

  const metrics = [
    {
      label: 'Active recruiters',
      value: activeRecruiters,
      subText: `${overloadedRecruiters} overloaded ${overloadedRecruiters === 1 ? 'recruiter' : 'recruiters'}`,
      icon: 'CRM__hire',
      iconColor: '#6366F1',
      bgColor: '#EEF2FF'
    },
    {
      label: 'Avg Orders per Recruiter',
      value: avgOrdersPerRecruiter.toFixed(1),
      subText: `Company avg : ${Math.round(companyAvgOrders)}`,
      icon: 'warning',
      iconColor: '#F59E0B',
      bgColor: '#FEF3C7'
    }
  ];

  return (
    <WidgetContainer>
      <Title>Recruiter overview</Title>
      <MetricsContainer>
        {metrics.map((metric, index) => (
          <MetricRow key={index}>
              <Icon 
                name={metric.icon} 
                width={24} 
                height={24}
                style={{ color: metric.iconColor }}
              />
            <MetricContent>
              <MetricLabel>{metric.label}</MetricLabel>
              <MetricValue>{metric.value}</MetricValue>
              <SubText>{metric.subText}</SubText>
            </MetricContent>
          </MetricRow>
        ))}
      </MetricsContainer>
    </WidgetContainer>
  );
};

export default RecruiterOverviewWidget;

