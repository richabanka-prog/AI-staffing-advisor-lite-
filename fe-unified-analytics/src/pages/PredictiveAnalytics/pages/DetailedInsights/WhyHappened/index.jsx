import React, { useState, useMemo, useCallback } from "react";
import { useShallow } from "zustand/react/shallow";
import { Box, Divider, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

import Icon from "../../../../../components/common/Icon";
import { useGlobalFiltersStore } from "../../../../../stores/global";
import { useFetchWidgetData } from "../../../../../api/common";
import {
  buildWhyKeyPlotPayload,
  WHY_KEY_WIDGET_MAP,
  RECRUITER_WHY_KEY_WIDGET_MAP,
} from "../helpers";
import { ImmediateFix } from "../styles";
import WhyHappenedPlot from "./WhyHappenedPlot";
import {
  WhyHappenedContainer,
  LeftPanel,
  LeftPanelHeader,
  WhyCard,
  WhyCardFocusArea,
  WhyCardText,
  WhyCardRecLink,
  SelectedIndicator,
  RightPanel,
  RightPanelHeader,
  RightPanelTitle,
  SwitchAllRecsLink,
  ShowingDetailsText,
  RecommendationCardNew,
  RecCardHeader,
  RecCardTitle,
  RecCardDescription,
} from "./styles";

// Format why_key into a readable focus area label
const formatWhyKeyLabel = (whyKey) => {
  if (!whyKey) return "";
  return whyKey.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

const WhyHappenedSection = ({
  whyHappenedV2,
  recommendations,
  insightId,
  personaType = "ta_lead",
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showAllRecs, setShowAllRecs] = useState(false);

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const widgetMap = personaType === "recruiter" ? RECRUITER_WHY_KEY_WIDGET_MAP : WHY_KEY_WIDGET_MAP;

  const selectedItem = whyHappenedV2?.[selectedIndex] || null;
  const selectedWhyKey = selectedItem?.why_key;
  const hasPlot = !!widgetMap[selectedWhyKey];

  // Build payload for the selected why_key's plot API
  const plotPayload = useMemo(() => {
    if (!hasPlot || !insightId) {
      return {
        queryKey: ["why-key-plot-disabled"],
        payload: null,
        apiIdentifier: "disabled",
        enabled: false,
        productId: "predictive-analytics",
      };
    }
    return buildWhyKeyPlotPayload({
      whyKey: selectedWhyKey,
      insightId,
      globalFilters,
      personaType,
    });
  }, [selectedWhyKey, insightId, globalFilters, hasPlot, personaType]);

  const {
    data: plotResponse,
    isLoading: isPlotLoading,
    isFetching: isPlotFetching,
  } = useFetchWidgetData(plotPayload);

  const plotData = plotResponse?.data?.data ?? [];
  const isLoading = (isPlotLoading || isPlotFetching) && !plotData?.length;

  // Count recommendations per why_key (simplified: show total count for each card)
  const getRecCountForItem = useCallback(
    (item) => {
      // Each why item can have associated recommendations
      // For now, show total recommendations count as they apply to all
      return recommendations?.length || 0;
    },
    [recommendations]
  );

  const handleCardClick = (index) => {
    setSelectedIndex(index);
    setShowAllRecs(false);
  };

  const toggleAllRecs = () => {
    setShowAllRecs((prev) => !prev);
  };

  if (!whyHappenedV2?.length) {
    return null;
  }

  return (
    <WhyHappenedContainer>
      {/* Left Panel: Why it happened cards */}
      <LeftPanel>
        <LeftPanelHeader>Why it happened({whyHappenedV2.length})</LeftPanelHeader>
        {whyHappenedV2.map((item, idx) => (
          <WhyCard
            key={idx}
            $isSelected={idx === selectedIndex}
            onClick={() => handleCardClick(idx)}
          >
            {idx === selectedIndex && (
              <SelectedIndicator>
                <CheckIcon sx={{ fontSize: 12 }} />
              </SelectedIndicator>
            )}
            <WhyCardFocusArea>{formatWhyKeyLabel(item.why_key)}</WhyCardFocusArea>
            <WhyCardText>{item.text}</WhyCardText>
            <WhyCardRecLink>
              {getRecCountForItem(item)} Recommendation{getRecCountForItem(item) !== 1 ? "s" : ""}
              <ChevronRightIcon sx={{ fontSize: 14 }} />
            </WhyCardRecLink>
          </WhyCard>
        ))}
      </LeftPanel>

      {/* Right Panel: Analysis & Recommendations */}
      <RightPanel>
        <RightPanelHeader>
          <RightPanelTitle>
            <Icon name="ai" />
            Analysis & Recommendations
          </RightPanelTitle>
          {!showAllRecs && recommendations?.length > 0 && (
            <SwitchAllRecsLink onClick={toggleAllRecs}>
              <OpenInNewIcon sx={{ fontSize: 14 }} />
              switch to all recommendations
            </SwitchAllRecsLink>
          )}
          {showAllRecs && (
            <SwitchAllRecsLink onClick={toggleAllRecs}>
              <OpenInNewIcon sx={{ fontSize: 14 }} />
              back to analysis
            </SwitchAllRecsLink>
          )}
        </RightPanelHeader>

        {!showAllRecs && selectedItem && (
          <>
            <ShowingDetailsText>
              Showing more details for:{"\n"}
              {selectedItem.text}
            </ShowingDetailsText>

            {/* Chart Plot (if available for this why_key) */}
            {hasPlot && (
              <WhyHappenedPlot
                whyKey={selectedWhyKey}
                plotData={plotData}
                isLoading={isLoading}
                personaType={personaType}
              />
            )}

            {/* Recommendations below the chart */}
            {recommendations?.map((rec, idx) => {
              const label = rec.heading || rec.actionLabel;
              const description = rec.action || rec.actionDescription;
              const isTangible = rec.action_type === "Tangible" || rec.actionType === "Tangible";

              return (
                <RecommendationCardNew key={idx}>
                  <RecCardHeader>
                    <RecCardTitle>
                      <Icon name="ai" />
                      {label}
                    </RecCardTitle>
                    {isTangible && (
                      <ImmediateFix>
                        <Icon name="lightning" />
                        Immediate fix
                      </ImmediateFix>
                    )}
                  </RecCardHeader>
                  <RecCardDescription>{description}</RecCardDescription>
                </RecommendationCardNew>
              );
            })}
          </>
        )}

        {showAllRecs && (
          <>
            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                lineHeight: "18px",
                color: "#718096",
              }}
            >
              All recommendations for this insight
            </Typography>
            {recommendations?.map((rec, idx) => {
              const label = rec.heading || rec.actionLabel;
              const description = rec.action || rec.actionDescription;
              const isTangible = rec.action_type === "Tangible" || rec.actionType === "Tangible";

              return (
                <RecommendationCardNew key={idx}>
                  <RecCardHeader>
                    <RecCardTitle>
                      <Icon name="ai" />
                      {label}
                    </RecCardTitle>
                    {isTangible && (
                      <ImmediateFix>
                        <Icon name="lightning" />
                        Immediate fix
                      </ImmediateFix>
                    )}
                  </RecCardHeader>
                  <RecCardDescription>{description}</RecCardDescription>
                </RecommendationCardNew>
              );
            })}
          </>
        )}
      </RightPanel>
    </WhyHappenedContainer>
  );
};

export default WhyHappenedSection;
