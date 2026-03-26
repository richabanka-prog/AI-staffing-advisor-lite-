import React, { useMemo } from "react";
import {
  WidgetContainer,
  Header,
  TitleContainer,
  Body,
  AverageContainer,
  AverageValue,
  AverageMax,
  AverageSubtext,
  DistributionRow,
  DistributionItem,
  DistributionLabel,
  BarContainer,
  BarFill,
  DistributionPercent,
} from "./styles";
import Title from "../../../../../components/common/Title";
import Tooltip from "../../../../../components/common/Tooltip";
import Icon from "../../../../../components/common/Icon";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

const DEFAULT_COLORS = {
  5: "#5DBB63",
  4: "#7BC96F",
  3: "#F2B94B",
  2: "#E26B5B",
  1: "#E05555",
};

const formatAverage = (value) => {
  if (value === null || value === undefined || value === "") {
    return "--";
  }
  if (typeof value === "number") {
    return value % 1 === 0 ? value.toFixed(0) : value.toFixed(1);
  }
  return value;
};

const toPercentage = (rawValue) => {
  if (rawValue === null || rawValue === undefined || rawValue === "") {
    return 0;
  }
  const numeric = typeof rawValue === "string" ? parseFloat(rawValue) : rawValue;
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  const scaled = numeric <= 1 ? numeric * 100 : numeric;
  return Math.min(100, Math.max(0, scaled));
};

const RatingDistribution = ({ config, data }) => {
  const averageValue = formatAverage(data?.average ?? data?.avgRating);
  const maxValue = data?.max ?? data?.maxRating ?? 5;
  const responsesCount = data?.responsesCount;
  const normalizedResponsesCount =
    responsesCount !== null && responsesCount !== undefined
      ? Number(String(responsesCount).replace(/,/g, ""))
      : null;
  const responsesText =
    data?.responsesText ||
    (normalizedResponsesCount !== null && !Number.isNaN(normalizedResponsesCount)
      ? `avg candidate rating (${normalizedResponsesCount.toLocaleString()} responses)`
      : "avg candidate rating");

  const distribution = useMemo(() => {
    const values = data?.distribution || data?.breakdown || [];
    return [...values].sort((a, b) => (b?.rating ?? 0) - (a?.rating ?? 0));
  }, [data?.distribution, data?.breakdown]);

  const hasData = distribution.length || (averageValue !== "--" && averageValue !== null);

  return (
    <WidgetContainer>
      <Header>
        <TitleContainer>
          {config?.showTitle !== false && (
            <Title text={config?.title || "Post-Interview Satisfaction"} />
          )}
          {!!config?.infoText && (
            <Tooltip
              text={config?.infoText}
              position={config?.tooltipStyle?.position}
              tooltipStyle={config?.tooltipStyle}
            >
              <Icon name="info" height={14} width={14} />
            </Tooltip>
          )}
        </TitleContainer>
      </Header>
      <Body>
        {!hasData && <WidgetEmptyState />}
        {hasData && (
          <>
            <AverageContainer>
              <AverageValue>
                {averageValue}
                <AverageMax>/{maxValue}</AverageMax>
              </AverageValue>
              <AverageSubtext>{responsesText}</AverageSubtext>
            </AverageContainer>
            <DistributionRow>
              {distribution.map((item) => {
                const ratingValue = item?.rating ?? item?.label;
                const ratingNumber = Number.isFinite(Number(ratingValue))
                  ? Number(ratingValue)
                  : null;
                const percentValue = toPercentage(item?.percentage ?? item?.percent ?? item?.value);
                return (
                  <DistributionItem key={`${ratingValue}-${item?.label || ""}`}>
                    <DistributionLabel>{item?.label || `${ratingValue}★`}</DistributionLabel>
                    <BarContainer>
                      <BarFill
                        style={{
                          width: `${percentValue}%`,
                          backgroundColor: item?.color || DEFAULT_COLORS[ratingNumber] || "#cbd5e1",
                        }}
                      />
                    </BarContainer>
                    <DistributionPercent>{Math.round(percentValue)}%</DistributionPercent>
                  </DistributionItem>
                );
              })}
            </DistributionRow>
          </>
        )}
      </Body>
    </WidgetContainer>
  );
};

export default RatingDistribution;
