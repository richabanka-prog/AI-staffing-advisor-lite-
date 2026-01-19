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

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94A3B8;
  font-size: 14px;
`;

const RecruiterOverviewWidget = ({ data }) => {
  const parsedData = data?.[0];

  if (!parsedData) {
    return (
      <WidgetContainer>
        <Title>Recruiter overview</Title>
        <EmptyState>No data available</EmptyState>
      </WidgetContainer>
    );
  }

  const formatValue = (value, isPercentage = false) => {
    if (!value) return isPercentage ? "0%" : "0";
    // Remove % if present and parse as float
    const numValue = parseFloat(String(value)?.replace('%', ''));
    if (isNaN(numValue)) return isPercentage ? "0%" : "0";
    // For percentage: multiply first, then format to avoid floating point issues
    return isPercentage ? `${(numValue * 100).toFixed(0)}%` : numValue.toFixed(2);
  };


  const totalHires = parsedData["Total Hires"] || "0";
  const withdrawalRate = parsedData["Withdrawal Rate"] || "0%";
  const companyAvgHires = parsedData["Company Avg Hires"] || "0";
  const companyAvgWithdrawalRate = parsedData["Company Avg Withdrawal Rate"] || "0%";

  const metrics = [
    {
      label: 'Hires',
      value: totalHires,
      companyAvg: `Company Avg. : ${formatValue(companyAvgHires)}`,
      icon: 'CRM__hire',
      iconColor: '#6366F1',
      bgColor: '#EEF2FF'
    },
    {
      label: 'Withdrawal rate',
      value: formatValue(withdrawalRate, true),
      companyAvg: `Company Avg. : ${formatValue(companyAvgWithdrawalRate, true)}`,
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