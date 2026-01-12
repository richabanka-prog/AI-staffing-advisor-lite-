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

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94A3B8;
  font-size: 14px;
`;

const RISK_COLORS = {
  'very_high': '#D32F2F',
  'high': '#EF9A9A',
  'medium': '#FFC296',
  'low': '#C5E08C',
  'very_low': '#85CB8B'
};

const OrdersOverviewWidget = ({ data }) => {
  const parsedData = data?.[0];

  const riskDistribution = useMemo(() => {
    if (!parsedData) {
      return [
        { label: 'Very high risk', value: 0, percentage: '0', color: RISK_COLORS.very_high },
        { label: 'High risk', value: 0, percentage: '0', color: RISK_COLORS.high },
        { label: 'Medium risk', value: 0, percentage: '0', color: RISK_COLORS.medium },
        { label: 'Low risk', value: 0, percentage: '0', color: RISK_COLORS.low },
        { label: 'Very low risk', value: 0, percentage: '0', color: RISK_COLORS.very_low }
      ];
    }

    // Helper function to parse percentage - handles both number and string formats
    const parsePercentage = (value) => {
      if (value === null || value === undefined) return 0;
      if (typeof value === 'number') {
        // API returns decimal (0.727273), multiply by 100 to get percentage
        return value * 100;
      }
      // If it's a string like "72.7%", remove % and parse
      return parseFloat(String(value).replace('%', '')) || 0;
    };

    // Parse counts from API response
    const veryHighRisk = parseInt(parsedData["Risk Very High Count"] || 0, 10);
    const highRisk = parseInt(parsedData["Risk High Count"] || 0, 10);
    const mediumRisk = parseInt(parsedData["Risk Medium Count"] || 0, 10);
    const lowRisk = parseInt(parsedData["Risk Low Count"] || 0, 10);
    const veryLowRisk = parseInt(parsedData["Risk Very Low Count"] || 0, 10);

    // Parse percentages from API response
    const veryHighPct = parsePercentage(parsedData["Pct Risk Very High"]);
    const highPct = parsePercentage(parsedData["Pct Risk High"]);
    const mediumPct = parsePercentage(parsedData["Pct Risk Medium"]);
    const lowPct = parsePercentage(parsedData["Pct Risk Low"]);
    const veryLowPct = parsePercentage(parsedData["Pct Risk Very Low"]);

    return [
      { label: 'Very high risk', value: veryHighRisk, percentage: veryHighPct?.toFixed(0), color: RISK_COLORS.very_high },
      { label: 'High risk', value: highRisk, percentage: highPct?.toFixed(0), color: RISK_COLORS.high },
      { label: 'Medium risk', value: mediumRisk, percentage: mediumPct?.toFixed(0), color: RISK_COLORS.medium },
      { label: 'Low risk', value: lowRisk, percentage: lowPct?.toFixed(0), color: RISK_COLORS.low },
      { label: 'Very low risk', value: veryLowRisk, percentage: veryLowPct?.toFixed(0), color: RISK_COLORS.very_low }
    ];
  }, [parsedData]);

  const totalOrders = parseInt(parsedData?.["Total Active Orders"] || "0", 10);

  // Calculate donut segments - only include items with value > 0 for rendering
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  const segments = riskDistribution
    .filter(item => item.value > 0)
    .map(item => {
      const percentage = totalOrders > 0 ? item.value / totalOrders : 0;
      const strokeDasharray = `${circumference * percentage} ${circumference}`;
      const strokeDashoffset = -currentOffset;
      currentOffset += circumference * percentage;

      return {
        ...item,
        strokeDasharray,
        strokeDashoffset
      };
    });

  if (!parsedData) {
    return (
      <WidgetContainer>
        <Title>Orders overview</Title>
        <EmptyState>No data available</EmptyState>
      </WidgetContainer>
    );
  }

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
    </WidgetContainer>
  );
};

export default OrdersOverviewWidget;