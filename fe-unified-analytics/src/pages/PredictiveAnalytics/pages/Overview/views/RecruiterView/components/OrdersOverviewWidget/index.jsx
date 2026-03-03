import React, { useMemo, useState, useRef, useCallback } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";
import { Box, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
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
  color: #3d4759;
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
  color: #3d4759;
  line-height: 1;
`;

const Label = styled.div`
  font-size: 11px;
  color: #64748b;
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
  background-color: ${(props) => props.color};
  flex-shrink: 0;
`;

const LegendLabel = styled.span`
  color: #64748b;
  flex: 1;
`;

const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94a3b8;
  font-size: 14px;
`;

const TooltipWrapper = styled.div`
  position: fixed;
  z-index: 1400;
  pointer-events: none;
  transform: translate(-50%, 0);
`;

const TooltipBox = styled.div`
  position: relative;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 12px 12px 14px 12px;
  font-family: inherit;
  min-width: 160px;
  &::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -6px;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 6px solid #e2e8f0;
  }
  &::before {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -5px;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 5px solid #ffffff;
  }
`;

const TooltipLine = styled.div`
  font-size: 10px;
  font-weight: 400;
  color: #718096;
  line-height: 1.4;
`;

const TooltipRIcon = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fbbf24;
  color: #000;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 6px auto 4px;
`;

const RISK_COLORS = {
  very_high: "#D32F2F",
  high: "#EF9A9A",
  medium: "#FFC296",
  low: "#C5E08C",
  very_low: "#85CB8B",
};

const OrdersOverviewWidget = ({ data }) => {
  const parsedData = data?.[0];
  const donutRef = useRef(null);
  const [hoveredSegmentIndex, setHoveredSegmentIndex] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const riskDistribution = useMemo(() => {
    if (!parsedData) {
      return [
        {
          label: "Very high risk",
          value: 0,
          percentage: "0",
          color: RISK_COLORS.very_high,
        },
        {
          label: "High risk",
          value: 0,
          percentage: "0",
          color: RISK_COLORS.high,
        },
        {
          label: "Medium risk",
          value: 0,
          percentage: "0",
          color: RISK_COLORS.medium,
        },
        {
          label: "Low risk",
          value: 0,
          percentage: "0",
          color: RISK_COLORS.low,
        },
        {
          label: "Very low risk",
          value: 0,
          percentage: "0",
          color: RISK_COLORS.very_low,
        },
      ];
    }

    // Helper function to parse percentage - handles both number and string formats
    const parsePercentage = (value) => {
      if (value === null || value === undefined) return 0;
      if (typeof value === "number") {
        // API returns decimal (0.727273), multiply by 100 to get percentage
        return value * 100;
      }
      // If it's a string like "72.7%", remove % and parse
      return parseFloat(String(value).replace("%", "")) || 0;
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
      {
        label: "Very high risk",
        value: veryHighRisk,
        percentage: veryHighPct?.toFixed(0),
        color: RISK_COLORS.very_high,
      },
      {
        label: "High risk",
        value: highRisk,
        percentage: highPct?.toFixed(0),
        color: RISK_COLORS.high,
      },
      {
        label: "Medium risk",
        value: mediumRisk,
        percentage: mediumPct?.toFixed(0),
        color: RISK_COLORS.medium,
      },
      {
        label: "Low risk",
        value: lowRisk,
        percentage: lowPct?.toFixed(0),
        color: RISK_COLORS.low,
      },
      {
        label: "Very low risk",
        value: veryLowRisk,
        percentage: veryLowPct?.toFixed(0),
        color: RISK_COLORS.very_low,
      },
    ];
  }, [parsedData]);

  const totalOrders = parseInt(parsedData?.["Total Active Orders"] || "0", 10);

  // Calculate donut segments - only include items with value > 0 for rendering
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  const segments = riskDistribution
    .filter((item) => item.value > 0)
    .map((item) => {
      const percentage = totalOrders > 0 ? item.value / totalOrders : 0;
      const strokeDasharray = `${circumference * percentage} ${circumference}`;
      const strokeDashoffset = -currentOffset;
      currentOffset += circumference * percentage;

      return {
        ...item,
        strokeDasharray,
        strokeDashoffset,
      };
    });

  const getSegmentIndexAt = useCallback(
    (clientX, clientY) => {
      if (!donutRef.current || segments.length === 0 || totalOrders === 0)
        return null;
      const rect = donutRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const cx = 60;
      const cy = 60;
      const dx = x - cx;
      const dy = y - cy;
      const distSq = dx * dx + dy * dy;
      if (
        distSq > radius * radius + 100 ||
        distSq < (radius - 16) * (radius - 16)
      )
        return null;
      const angle = Math.atan2(dy, dx);
      const angleFromTop =
        ((Math.PI / 2 - angle + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI);
      let cum = 0;
      for (let i = 0; i < segments.length; i++) {
        const p = segments[i].value / totalOrders;
        if (angleFromTop >= cum && angleFromTop < cum + p) return i;
        cum += p;
      }
      return segments.length - 1;
    },
    [segments, totalOrders],
  );

  const handleDonutMouseMove = useCallback(
    (e) => {
      const index = getSegmentIndexAt(e.clientX, e.clientY);
      setHoveredSegmentIndex(index);
      setTooltipPos({ x: e.clientX, y: e.clientY });
    },
    [getSegmentIndexAt],
  );

  const handleDonutMouseLeave = useCallback(() => {
    setHoveredSegmentIndex(null);
  }, []);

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
        <DonutContainer
          ref={donutRef}
          onMouseMove={handleDonutMouseMove}
          onMouseLeave={handleDonutMouseLeave}
        >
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
            <Label>
              Total active
              <br />
              orders
            </Label>
          </CenterText>
        </DonutContainer>

        {hoveredSegmentIndex !== null && segments[hoveredSegmentIndex] && (
          <TooltipWrapper
            style={{
              left: tooltipPos.x,
              top: tooltipPos.y - 12,
              transform: "translate(-50%, -100%)",
            }}
          >
            <TooltipBox>
              <TooltipLine>
                {segments[hoveredSegmentIndex].label} -{" "}
                {segments[hoveredSegmentIndex].value} (
                {segments[hoveredSegmentIndex].percentage}%)
              </TooltipLine>
              <TooltipLine>
                Fill probability -{" "}
                {parsedData["Fill Probability"] != null
                  ? `${(Number(parsedData["Fill Probability"]) * 100).toFixed(
                      0,
                    )}%`
                  : "—"}
              </TooltipLine>
              <TooltipLine>
                Time to fill -{" "}
                {parsedData["Time to Fill Days"] != null
                  ? `${Math.round(Number(parsedData["Time to Fill Days"]))}d`
                  : "—"}
              </TooltipLine>
              <TooltipLine>
                Avg. days open -{" "}
                {parsedData["Job Age Days"] != null
                  ? `${Math.round(Number(parsedData["Job Age Days"]))}d`
                  : "—"}
              </TooltipLine>
            </TooltipBox>
          </TooltipWrapper>
        )}

        <LegendContainer>
          {riskDistribution.map((item, index) => (
            <LegendItem key={index}>
              <ColorDot color={item.color} />
              <LegendLabel>
                {item.label} - {item.value} ({item.percentage}%)
              </LegendLabel>
            </LegendItem>
          ))}
        </LegendContainer>
      </ContentContainer>
      {parsedData?.["Bandwidth Status"] === "overloaded" ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: "12px",
            py: "6px",
            gap: "4px",
            backgroundColor: "error.lighter",
            borderRadius: "8px",
            border: "1px solid",
            borderColor: "error.light",
          }}
        >
          <InfoOutlinedIcon sx={{ fontSize: 16, color: "error.main" }} />
          <Typography variant="body1Medium" color="error.main">
            You are overloaded.
          </Typography>
        </Box>
      ) : null}
    </WidgetContainer>
  );
};

export default OrdersOverviewWidget;
