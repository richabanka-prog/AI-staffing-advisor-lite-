import React, { useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3D4759;
  margin-bottom: 0.5rem;
`;

const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex: 1;
`;

const DonutContainer = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
`;

const DonutSVG = styled.svg`
  transform: rotate(-90deg);
`;

const CenterText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
`;

const TotalOrders = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: #3D4759;
  line-height: 1;
`;

const Label = styled.div`
  font-size: 11px;
  color: #64748B;
  margin-top: 4px;
`;

const LegendContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 12px;
`;

const ColorDot = styled.div`
  width: 24px;
  height: 12px;
  border-radius: 8px;
  background-color: ${props => props.color};
  flex-shrink: 0;
`;

const LegendLabel = styled.span`
  color: #64748B;
  flex: 1;
`;

const WorkloadBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background-color: ${props => {
    switch (props.status) {
      case 'overloaded': return '#FEF2F2';
      case 'stretched': return '#FEF9E7';
      case 'optimal': return '#F0FDF4';
      default: return '#F3F4F6';
    }
  }};
  border-radius: 8px;
  border-left: 3px solid ${props => {
    switch (props.status) {
      case 'overloaded': return '#DC2626';
      case 'stretched': return '#F59E0B';
      case 'optimal': return '#16A34A';
      default: return '#9CA3AF';
    }
  }};
`;

const WorkloadIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => {
    switch (props.status) {
      case 'overloaded': return '#DC2626';
      case 'stretched': return '#F59E0B';
      case 'optimal': return '#16A34A';
      default: return '#9CA3AF';
    }
  }};
`;

const WorkloadText = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${props => {
    switch (props.status) {
      case 'overloaded': return '#991B1B';
      case 'stretched': return '#92400E';
      case 'optimal': return '#166534';
      default: return '#4B5563';
    }
  }};
`;

const RISK_COLORS = {
  'very_high': '#D32F2F',
  'high': '#EF9A9A',
  'medium': '#FFC296',
  'low': '#C5E08C',
  'very_low': '#85CB8B'
};

const OrdersOverviewWidget = ({ recruiterData, recruiterDetails }) => {
  const riskDistribution = useMemo(() => {
    const activeOrders = recruiterData?.active_orders || recruiterDetails?.active_orders || 0;
    
    if (activeOrders === 0) {
      // Return all categories with 0 values if no data
      return [
        { label: 'Very high risk', value: 0, percentage: '0', color: RISK_COLORS.very_high },
        { label: 'High risk', value: 0, percentage: '0', color: RISK_COLORS.high },
        { label: 'Medium risk', value: 0, percentage: '0', color: RISK_COLORS.medium },
        { label: 'Low risk', value: 0, percentage: '0', color: RISK_COLORS.low },
        { label: 'Very low risk', value: 0, percentage: '0', color: RISK_COLORS.very_low }
      ];
    }

    // Use actual risk distribution from recruiterDetails if available
    const riskDist = recruiterDetails?.risk_distribution || {};
    
    const veryHighRisk = riskDist.VERY_HIGH_RISK || 0;
    const highRisk = riskDist.HIGH_RISK || 0;
    const mediumRisk = riskDist.MEDIUM_RISK || 0;
    const lowRisk = riskDist.LOW_RISK || 0;
    const veryLowRisk = riskDist.VERY_LOW_RISK || 0;

    // Always return all categories, even if value is 0
    const distribution = [
      { label: 'Very high risk', value: veryHighRisk, color: RISK_COLORS.very_high },
      { label: 'High risk', value: highRisk, color: RISK_COLORS.high },
      { label: 'Medium risk', value: mediumRisk, color: RISK_COLORS.medium },
      { label: 'Low risk', value: lowRisk, color: RISK_COLORS.low },
      { label: 'Very low risk', value: veryLowRisk, color: RISK_COLORS.very_low }
    ];

    // Calculate percentages for all items
    return distribution.map(item => ({
      ...item,
      percentage: activeOrders > 0 ? ((item.value / activeOrders) * 100).toFixed(0) : '0'
    }));
  }, [recruiterData, recruiterDetails]);

  const totalOrders = recruiterData?.active_orders || recruiterDetails?.active_orders || 0;
  const bandwidthStatus = recruiterDetails?.bandwidth_status || recruiterData?.bandwidth_status || 'optimal';

  // Calculate donut segments - only include items with value > 0 for rendering
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  const segments = riskDistribution
    .filter(item => item.value > 0)
    .map(item => {
      const percentage = item.value / totalOrders;
      const strokeDasharray = `${circumference * percentage} ${circumference}`;
      const strokeDashoffset = -currentOffset;
      currentOffset += circumference * percentage;

      return {
        ...item,
        strokeDasharray,
        strokeDashoffset
      };
    });

  const getWorkloadMessage = (status) => {
    switch (status) {
      case 'overloaded':
        return 'You are overloaded.';
      case 'stretched':
        return 'You are stretched.';
      case 'optimal':
        return 'Workload is optimal.';
      default:
        return 'Status unknown.';
    }
  };

  return (
    <WidgetContainer>
      <Title>Orders overview</Title>
      
      <ContentContainer>
        <DonutContainer>
          <DonutSVG width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="16"
            />
            {segments.map((segment, index) => (
              <circle
                key={index}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="16"
                strokeDasharray={segment.strokeDasharray}
                strokeDashoffset={segment.strokeDashoffset}
              />
            ))}
          </DonutSVG>
          <CenterText>
            <TotalOrders>{totalOrders}</TotalOrders>
            <Label>Total active<br />orders</Label>
          </CenterText>
        </DonutContainer>

        <LegendContainer>
          {riskDistribution.map((item, index) => (
            <LegendItem key={index}>
              <ColorDot color={item.color} />
              <LegendLabel>{item.label} - {item.value} ({item.percentage}%)</LegendLabel>
            </LegendItem>
          ))}
        </LegendContainer>
      </ContentContainer>

      <WorkloadBanner status={bandwidthStatus}>
        <WorkloadIcon status={bandwidthStatus}>
          <Icon name={bandwidthStatus === 'overloaded' ? 'warning' : 'check-circle'} width={16} height={16} />
        </WorkloadIcon>
        <WorkloadText status={bandwidthStatus}>
          {getWorkloadMessage(bandwidthStatus)}
        </WorkloadText>
      </WorkloadBanner>
    </WidgetContainer>
  );
};

export default OrdersOverviewWidget;

