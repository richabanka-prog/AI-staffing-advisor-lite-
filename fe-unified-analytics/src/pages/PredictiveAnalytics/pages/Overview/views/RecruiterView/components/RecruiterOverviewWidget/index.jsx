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

const CompanyAvg = styled.div`
  font-size: 12px;
  color: #64748B;
  margin-top: 0.25rem;
`;

const RecruiterOverviewWidget = ({ recruiterData, recruiterDetails, allRecruitersDetails }) => {
  // Calculate company benchmarks from all recruiter details
  const companyBenchmarks = useMemo(() => {
    if (!allRecruitersDetails || Object.keys(allRecruitersDetails).length === 0) {
      return { avgHires: 0, avgWithdrawalRate: 0 };
    }

    const allDetails = Object.values(allRecruitersDetails);
    
    const totalHires = allDetails.reduce((sum, details) => 
      sum + (details.metrics?.total_hires || 0), 0
    );
    
    const totalWithdrawalRate = allDetails.reduce((sum, details) => 
      sum + (details.metrics?.withdrawal_rate || 0), 0
    );

    return {
      avgHires: Math.round(totalHires / allDetails.length),
      avgWithdrawalRate: totalWithdrawalRate / allDetails.length
    };
  }, [allRecruitersDetails]);

  const totalHires = recruiterDetails?.total_hires || recruiterData?.total_hires || 0;
  const withdrawalRate = recruiterDetails?.withdrawal_rate || recruiterData?.withdrawal_rate || 0;

  const metrics = [
    {
      label: 'Hires',
      value: totalHires,
      companyAvg: `Company avg : ${Math.round(companyBenchmarks.avgHires)}`,
      icon: 'CRM__hire',
      iconColor: '#6366F1',
      bgColor: '#EEF2FF'
    },
    {
      label: 'Withdrawal rate',
      value: `${(withdrawalRate * 100).toFixed(1)}%`,
      companyAvg: `Company avg : ${(companyBenchmarks.avgWithdrawalRate * 100).toFixed(0)}%`,
      icon: 'warning',
      iconColor: '#64748B',
      bgColor: '#F1F5F9'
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
                width={18} 
                height={18}
                style={{ color: metric.iconColor }}
              />
            <MetricContent>
              <MetricLabel>{metric.label}</MetricLabel>
              <MetricValue>{metric.value}</MetricValue>
              <CompanyAvg>{metric.companyAvg}</CompanyAvg>
            </MetricContent>
          </MetricRow>
        ))}
      </MetricsContainer>
    </WidgetContainer>
  );
};

export default RecruiterOverviewWidget;

