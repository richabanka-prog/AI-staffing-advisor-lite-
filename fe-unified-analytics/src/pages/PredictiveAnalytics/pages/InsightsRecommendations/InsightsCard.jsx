import React, { useMemo } from "react";
import format from "date-fns/format";
import { Box, Divider, Typography } from "@mui/material";

import {
  Card,
  CardWrapper,
  CardContent,
  CardTitle,
  CardDescription,
  CardTag,
  InfoContainer,
  ImmediateTag,
  EntityName,
  BandwidthChip,
  OrdersAffected,
  OrdersText,
  ProgressBar,
  ProgressFill,
  CardSubtitle,
  TagWithIcon,
  FocusAreasList,
  FocusAreaItem,
  CardRow,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from "../../constants";
import {
  TriangleAlert,
  FileInput,
  Filter,
  User,
  CircleCheckBig,
} from "lucide-react";
import Avatar from "@mui/material/Avatar";
import PriorityChip from "./components/PriorityChip";

// Tag icons mapping
export const TAG_ICON_MAP = {
  "Quick Win": <CircleCheckBig height={16} width={16} />,
  Risk: <TriangleAlert height={16} width={16} />,
  "Funnel Bottleneck": <Filter height={16} width={16} />,
  Withdrawal: <FileInput height={16} width={16} />,
  "Recruiter Overload": <User height={16} width={16} />,
};

// Helper to safely parse JSON that may contain NaN values
const safeJsonParse = (jsonString, fallback = {}) => {
  if (!jsonString || typeof jsonString !== "string") {
    return fallback;
  }
  try {
    // Replace NaN with null before parsing (NaN is not valid JSON)
    const sanitized = jsonString.replace(/:\s*NaN/g, ": null");
    return JSON.parse(sanitized);
  } catch {
    return fallback;
  }
};
/**
 * InsightsCard - Modular component for rendering insight cards
 * @param {Object} insight - The insight data
 * @param {string} personaType - 'ta_lead' | 'manager' | 'recruiter'
 * @param {Function} onClick - Click handler for the card
 */
const InsightsCard = ({ insight, personaType = "ta_lead", onClick }) => {
  // Handle focus_areas - could be array or JSON string
  const focusAreas = useMemo(() => {
    if (Array.isArray(insight?.focus_areas)) {
      return insight.focus_areas;
    }
    try {
      return JSON.parse(insight?.focus_areas || "[]");
    } catch {
      return [];
    }
  }, [insight?.focus_areas]);

  // Handle recommendations - could be array (Recommendations) or JSON string (actions)
  const recommendations = useMemo(() => {
    // If Recommendations is already an array, use it directly
    if (Array.isArray(insight?.Recommendations)) {
      return insight.Recommendations;
    }
    // If actions is already an array, use it directly
    if (Array.isArray(insight?.actions)) {
      return insight.actions;
    }
    // Try to parse actions as JSON string
    if (typeof insight?.actions === "string") {
      try {
        // Fix double-escaped quotes if present
        let jsonString = insight.actions;
        if (jsonString.includes('""')) {
          jsonString = jsonString.replace(/""/g, '"');
        }
        return JSON.parse(jsonString);
      } catch {
        return [];
      }
    }
    return [];
  }, [insight?.Recommendations, insight?.actions]);
  // Handle both field naming conventions: action_type (API) and actionType (mock)
  const isTangible = recommendations?.some(
    (recommendation) =>
      recommendation.action_type === "Tangible" ||
      recommendation.actionType === "Tangible",
  );
  const tangibleCount = recommendations?.filter(
    (recommendation) =>
      recommendation.action_type === "Tangible" ||
      recommendation.actionType === "Tangible",
  ).length;

  const getInitials = (name) => {
    if (!name) return "??";
    return name.slice(0, 2).toUpperCase();
  };
  const ImmediateTagChip = () => {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4px",
          py: "4px",
          px: "8px",
          borderRadius: "8px",
          border: "1px solid",
          borderColor: "border.main",
        }}
      >
        <Icon name="lightning" height={12} width={12} />
        <Typography variant="body2Medium" color="primary.main">
          {tangibleCount > 1
            ? `${tangibleCount} Immediate fixes`
            : "Immediate fix"}
        </Typography>
      </Box>
    );
  };

  // const PriorityChip = () => {
  //   return (
  //     <Box
  //       sx={{
  //         display: "flex",
  //         alignItems: "center",
  //         py: "4px",
  //         px: "8px",
  //         borderRadius: "8px",
  //         backgroundColor: PRIORITY_COLOR_MAP[insight.Priority]?.bgColor,
  //       }}
  //     >
  //       <Typography
  //         variant="body2Medium"
  //         color={PRIORITY_COLOR_MAP[insight.Priority]?.color}
  //       >
  //         {PRIORITY_COLOR_MAP[insight.Priority]?.label || insight.Priority}
  //       </Typography>
  //     </Box>
  //   );
  // };
  // Manager View Card
  if (personaType === "manager") {
    return (
      <Card onClick={onClick}>
        <CardWrapper>
          <CardContent>
            {/* Row 1: Avatar, Name, Bandwidth, Immediate Fix, Orders Affected */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <CardRow style={{ justifyContent: "space-between" }}>
                <CardRow gap="12px">
                  <Avatar
                    sx={{
                      backgroundColor: "primary.lighter",
                      height: "32px",
                      width: "32px",
                    }}
                  >
                    <Typography variant="body1Medium" color="primary.main">
                      {getInitials(insight.Entity) || "??"}
                    </Typography>
                  </Avatar>
                  <Typography variant="subtitle2SemiBold" color="text.darker">
                    {insight.Category == 'recruiter' ? insight.recruiter_name : insight.Entity}
                  </Typography>
                  <BandwidthChip type={insight.recruiter_bandwidth}>
                    <Typography variant="body2Medium">
                      {insight.recruiter_bandwidth}
                    </Typography>
                  </BandwidthChip>
                  {isTangible ? <ImmediateTagChip /> : null}
                </CardRow>
                <CardRow gap="12px">
                  <OrdersAffected>
                    <OrdersText>
                      {insight.affected_orders}/{insight["Total Orders"]} Orders
                      Affected
                    </OrdersText>
                    <ProgressBar>
                      <ProgressFill
                        percentage={
                          (insight.affected_orders / insight["Total Orders"]) * 100
                        }
                      />
                    </ProgressBar>
                  </OrdersAffected>
                  <Icon name="arrow-right" />
                </CardRow>
              </CardRow>
              <Typography variant="body1Regular" color="text.main">
                {insight.Title ||
                  `${insight.affected_orders} job orders with high fill probability that could be closed quickly`}
              </Typography>
            </Box>
            {/* Subtitle */}

            <Divider sx={{ borderStyle: "dashed" }} />

            {/* Row 2: Tag with icon + Focus areas with bullets */}
            <CardRow gap="16px">
              <TagWithIcon>
                {TAG_ICON_MAP[insight.tag] ?? null}
                <Typography variant="body2Medium" color="text.dark">
                  {INSIGHT_TAG_MAP[insight.tag]?.label || insight.tag}
                </Typography>
              </TagWithIcon>
              <FocusAreasList>
                {focusAreas?.map((focusArea, index) => (
                  <FocusAreaItem key={focusArea}>
                    <Typography variant="body2Medium" color="text.darker">
                      {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                    </Typography>
                  </FocusAreaItem>
                ))}
              </FocusAreasList>
            </CardRow>
          </CardContent>
        </CardWrapper>
      </Card>
    );
  }

  // Recruiter View Card
  if (personaType === "recruiter") {
    return (
      <Card onClick={onClick}>
        <CardWrapper>
          <CardContent>
            {/* Row 1: Order Name, Priority, Immediate Fix */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {(() => {
                const orderDetails = safeJsonParse(insight.order_details, {});
                return (
                  <>
                    <CardRow style={{ justifyContent: "space-between" }}>
                      <CardRow gap="12px" style={{ flex: 1 }}>
                        <Typography variant="subtitle2SemiBold" color="text.darker">
                          {orderDetails?.job_name || orderDetails?.orderName || insight.Title}
                        </Typography>
                        <PriorityChip insightPriority={insight.Priority} />
                        {isTangible ? <ImmediateTagChip /> : null}
                      </CardRow>
                      <Icon name="arrow-right" />
                    </CardRow>

                    {/* Subtitle: Category | Client Name */}
                    <Typography variant="body1Regular" color="text.main">
                      {orderDetails?.job_category || orderDetails?.category || "N/A"} |&nbsp;
                      {orderDetails?.job_company || orderDetails?.clientName || "N/A"}
                    </Typography>
                  </>
                );
              })()}
            </Box>
            <Divider sx={{ borderStyle: "dashed" }} />

            {/* Row 2: Tag with icon + Focus areas with bullets */}
            <CardRow gap="16px">
              <TagWithIcon>
                {TAG_ICON_MAP[insight.tag] ?? null}
                <Typography variant="body2Medium" color="text.dark">
                  {INSIGHT_TAG_MAP[insight.tag]?.label || insight.tag}
                </Typography>
              </TagWithIcon>
              <FocusAreasList>
                {focusAreas?.map((focusArea) => (
                  <FocusAreaItem key={focusArea}>
                    <Typography variant="body2Medium" color="text.darker">
                      {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                    </Typography>
                  </FocusAreaItem>
                ))}
              </FocusAreasList>
            </CardRow>
          </CardContent>
        </CardWrapper>
      </Card>
    );
  }

  // TA Lead View Card (default)
  return (
    <Card onClick={onClick} isTangible={isTangible}>
      <CardWrapper>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "16px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <Typography variant="subtitle2Medium" color="text.darker">
                {insight.Title}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: "4px",
              }}
            >
              <PriorityChip insightPriority={insight.Priority} />
              {/* <CardTag
                bgColor={PRIORITY_COLOR_MAP[insight.Priority]?.bgColor}
                color={PRIORITY_COLOR_MAP[insight.Priority]?.color}
              >
                {PRIORITY_COLOR_MAP[insight.Priority]?.label ||
                  insight.Priority}
              </CardTag> */}
              {isTangible ? <ImmediateTagChip /> : null}
            </Box>
          </Box>
          <Divider sx={{ borderStyle: "dashed" }} />
          <InfoContainer>
            {/* <CardDescription
              style={{
                color: "#718096",
                fontSize: "12px",
                whiteSpace: "nowrap",
              }}
            >
              {format(new Date(insight["Insight Date"]), "PP")}
            </CardDescription> */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                justifyContent: "center",
                padding: "4px 8px",
                borderRadius: "8px",
                backgroundColor: "primary.lighter",
                whiteSpace: "nowrap",
              }}
            >
              {/* <Icon
                name={TAG_ICON_MAP[insight.tag] || "tag"}
                height={14}
                width={14}
              /> */}
              {TAG_ICON_MAP[insight.tag] ?? null}
              <Typography variant="body2Medium" color="text.dark">
                {INSIGHT_TAG_MAP[insight.tag]?.label || insight.tag}
              </Typography>
            </Box>
            <FocusAreasList>
              {focusAreas?.map((focusArea) => (
                <FocusAreaItem key={focusArea}>
                  <Typography variant="body2Medium" color="text.darker">
                    {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                  </Typography>
                </FocusAreaItem>
              ))}
            </FocusAreasList>
          </InfoContainer>
        </CardContent>

        <Icon name="arrow-right" style={{ alignSelf: "flex-start" }} />
      </CardWrapper>
    </Card>
  );
};

export default InsightsCard;
