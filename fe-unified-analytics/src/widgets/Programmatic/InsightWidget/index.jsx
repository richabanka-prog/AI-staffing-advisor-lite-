import React, { useRef, useState } from "react";

import {
  Body,
  CardHeader,
  Footer,
  InsightCard,
  InsightDescription,
  InsightWidgetContainer,
  MainDescription,
  MainPercentage,
  MainPerformanceMetric,
  MetricDescription,
  MetricItem,
  MetricsList,
  MetricValue,
  Separator,
} from "./styles";

import Dropdown from "../../../components/common/Dropdown";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import useOnClickOutside from "../../../utils/useOnClickOutside";

// Dummy data for insights
const DUMMY_INSIGHT_DATA = {
  mainPerformance: {
    percentage: "24%",
    description: "You've improved your overall performance by",
  },
  metrics: [
    {
      id: 1,
      description: "You've lowered recruitment spend",
      value: "10%",
    },
    {
      id: 2,
      description: "Conversion rate has increased",
      value: "10%",
    },
    {
      id: 3,
      description: "You've enhanced your job post quality",
      value: "46%",
    },
  ],
  bottomDescription:
    "Gain valuable insights into your performance with our detailed reports.",
};

// Generate report options
const REPORT_OPTIONS = [
  {
    id: 1,
    display: "Performance Summary Report",
  },
  {
    id: 2,
    display: "Detailed Analytics Report",
  },
  {
    id: 3,
    display: "Custom Insights Report",
  },
  {
    id: 4,
    display: "Benchmark Comparison Report",
  },
];

const InsightWidget = ({
  data = DUMMY_INSIGHT_DATA,
  config = { showTitle: false },
  onDownload,
  onGenerateReport = (option) => console.log("Generate report:", option),
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useOnClickOutside(dropdownRef, () => setIsDropdownOpen(false));

  const handleGenerateReportClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleReportSelect = (option) => {
    onGenerateReport(option);
    setIsDropdownOpen(false);
  };

  return (
    <InsightWidgetContainer>
      <Body>
        {data && (
          <InsightCard>
            <CardHeader>
              <Icon name="getScore" height={16} width={16} />
            </CardHeader>

            <MainPerformanceMetric>
              <MainDescription>
                {data.mainPerformance.description}
              </MainDescription>
              <MainPercentage>{data.mainPerformance.percentage}</MainPercentage>
            </MainPerformanceMetric>

            <MetricsList>
              {data.metrics.map((metric) => (
                <MetricItem key={metric.id}>
                  <MetricDescription>{metric.description}</MetricDescription>
                  <MetricValue>{metric.value}</MetricValue>
                </MetricItem>
              ))}
            </MetricsList>
            <Separator />
          </InsightCard>
        )}
        {!data && <WidgetEmptyState />}
      </Body>
      <Footer>
        <InsightDescription>{data.bottomDescription}</InsightDescription>
        <div style={{ width: "100%" }}>
          <Dropdown
            idKey="id"
            valueKey="display"
            options={REPORT_OPTIONS}
            placeholder="Generate report"
            onChange={handleReportSelect}
            customOptionsContainerStyle={{
              width: "100%",
              borderRadius: "8px",
              border: "1px solid #E2E8F0",
              background: "#FFF",
              padding: "4px",
              boxShadow:
                "0 1px 2px 0 rgba(0, 0, 0, 0.06), 0 1px 3px 0 rgba(0, 0, 0, 0.10)",
            }}
            customOptionStyle={{
              padding: "6px 12px",
              borderRadius: "8px",
              fontSize: "14px",
            }}
            dropdownButtonStyle={{
              width: "100%",
              padding: "6px 12px",
              background: "#E8EAF6",
              border: "none",
              borderRadius: "4px",
              color: "#303F9F",
              fontSize: "14px",
              fontWeight: "500",
              lineHeight: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          />
        </div>
      </Footer>
    </InsightWidgetContainer>
  );
};

export default InsightWidget;
