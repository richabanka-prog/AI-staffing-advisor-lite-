import React from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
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
  color: #3d4759;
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
  border-bottom: ${(props) => (props.showBorder ? "1px solid #E5E7EB" : "none")};
  padding: 12px 24px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background-color: ${(props) => props.bgColor || "#F3F4F6"};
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
  color: #3d4759;
`;

const CompanyAvg = styled.div`
  font-size: 12px;
  color: #64748b;
`;

const MetricValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #3d4759;
  margin-left: auto;
  white-space: nowrap;
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94a3b8;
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

  const formatValue = (value, isPercentage = false) => {
    if (!value) return isPercentage ? "0%" : "0";
    // Remove % if present and parse as float
    const numValue = parseFloat(String(value)?.replace("%", ""));
    if (isNaN(numValue)) return isPercentage ? "0%" : "0";
    // For percentage: multiply first, then format to 1 decimal, strip trailing .0
    if (isPercentage) {
      const pctValue = parseFloat((numValue * 100).toFixed(1));
      return `${pctValue}%`;
    }
    return numValue.toFixed(2);
  };

  const avgTTF = parsedData["Avg Time to Fill"] || "0";
  const avgFillProb = parsedData["Fill Probability"] || "0%";
  const avgRiskScore = parsedData["Avg Risk Score"] || "0%";

  const companyAvgTTF = parsedData["Company Avg Time to Fill"] || "0";
  const companyAvgFillProb = parsedData["Company Fill Probability"] || "0%";
  const companyAvgRiskScore = parsedData["Company Avg Risk Score"] || "0%";

  const metrics = [
    {
      label: "Avg time to fill",
      value: `${Math.round(parseFloat(avgTTF))} days`,
      companyAvg: `Benchmark : ${Math.round(parseFloat(companyAvgTTF))} days`,
      icon: <VisibilityOutlinedIcon sx={{ fontSize: 18, color: "#12919D" }} />,
      // iconColor: '#6366F1',
      bgColor: "#fff",
    },
    {
      label: "Fill probability",
      value: formatValue(avgFillProb, true),
      companyAvg: `Benchmark : ${formatValue(companyAvgFillProb, true)}`,
      icon: "cpa",
      iconColor: "#9B1F7A",
      bgColor: "#F7FAFC",
    },
    {
      label: "Risk score",
      value: formatValue(avgRiskScore, true),
      companyAvg: `Benchmark : ${formatValue(companyAvgRiskScore, true)}`,
      icon: "cpc",
      iconColor: "#D77B26",
      bgColor: "#fff",
    },
  ];

  return (
    <WidgetContainer>
      <Title>Performance overview</Title>
      <MetricsContainer>
        {metrics.map((metric, index) => (
          <MetricRow
            key={index}
            showBorder={index < metrics.length - 1}
            style={{ backgroundColor: metric.bgColor }}
          >
            {metric.label === "Avg time to fill" ? (
              metric.icon
            ) : (
              <Icon name={metric.icon} width={18} height={18} style={{ color: metric.iconColor }} />
            )}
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
