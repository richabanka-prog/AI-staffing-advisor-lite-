import React, { useState, useMemo, useCallback } from "react";
import { useShallow } from "zustand/react/shallow";
import { Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Repeat } from "lucide-react";

import Icon from "../../../../../components/common/Icon";
import { useGlobalFiltersStore } from "../../../../../stores/global";
import { useFetchWidgetData } from "../../../../../api/common";
import { buildWhyKeyPlotPayload, resolveWhyKeyWidgetId } from "../helpers";
import { ImmediateFix } from "../styles";
import EmptyStateWithSVG from "../../../components/EmptyStateWithSVG";
import WhyHappenedPlot from "./WhyHappenedPlot";
import {
  WhyHappenedContainer,
  LeftPanel,
  LeftPanelHeader,
  WhyCard,
  WhyCardRecSection,
  WhyCardRecLink,
  SelectedIndicator,
  RightPanel,
  RightPanelTopSection,
  RightPanelHeader,
  RightPanelTitle,
  SwitchAllRecsLink,
  RecommendationCardOuter,
  RecommendationCardNew,
  RecCardHeader,
  RecCardTitle,
  RecCardDescription,
} from "./styles";
import MagicAiIcon from "../../../components/MagicAiIcon";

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
  widgets = [],
}) => {
  const [showAllRecs, setShowAllRecs] = useState(false);

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const defaultSelectedIndex = useMemo(() => {
    if (!whyHappenedV2?.length || !recommendations?.length) return 0;
    const idx = whyHappenedV2.findIndex(
      (item) =>
        recommendations.some((rec) => rec.why_key === item.why_key) ||
        !!resolveWhyKeyWidgetId({ whyKey: item.why_key, personaType, widgets })
    );
    return idx >= 0 ? idx : 0;
  }, [whyHappenedV2, recommendations, personaType, widgets]);

  const [selectedIndex, setSelectedIndex] = useState(defaultSelectedIndex);

  const selectedItem = whyHappenedV2?.[selectedIndex] || null;
  const selectedWhyKey = selectedItem?.why_key;
  const hasPlot = !!resolveWhyKeyWidgetId({ whyKey: selectedWhyKey, personaType, widgets });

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
      widgets,
    });
  }, [selectedWhyKey, insightId, globalFilters, hasPlot, personaType, widgets]);

  const {
    data: plotResponse,
    isLoading: isPlotLoading,
    isFetching: isPlotFetching,
  } = useFetchWidgetData(plotPayload);

  const plotData = plotResponse?.data?.data ?? [];
  const isLoading = (isPlotLoading || isPlotFetching) && !plotData?.length;

  // Filter recommendations matching a specific why_key
  const getRecsForWhyKey = useCallback(
    (whyKey) => {
      if (!recommendations?.length || !whyKey) return [];
      return recommendations.filter((rec) => rec.why_key === whyKey);
    },
    [recommendations]
  );

  // Count recommendations for a why card
  const getRecCountForItem = useCallback(
    (item) => {
      return getRecsForWhyKey(item?.why_key)?.length || 0;
    },
    [getRecsForWhyKey]
  );

  const handleCardClick = (index) => {
    const item = whyHappenedV2?.[index];
    if (
      !getRecCountForItem(item) &&
      !resolveWhyKeyWidgetId({ whyKey: item?.why_key, personaType, widgets })
    )
      return;
    setSelectedIndex(index);
    setShowAllRecs(false);
  };

  const toggleAllRecs = () => {
    setShowAllRecs((prev) => {
      if (!prev) {
        // Switching to all recommendations → deselect left panel card
        setSelectedIndex(-1);
      } else {
        // Back to analysis → select first card with recommendations
        setSelectedIndex(defaultSelectedIndex);
      }
      return !prev;
    });
  };

  if (!whyHappenedV2?.length) {
    return null;
  }

  return (
    <WhyHappenedContainer>
      {/* Left Panel: Why it happened cards */}
      <LeftPanel>
        <LeftPanelHeader>Why it happened({whyHappenedV2.length})</LeftPanelHeader>
        {whyHappenedV2.map((item, idx) => {
          const hasContent =
            getRecCountForItem(item) > 0 ||
            !!resolveWhyKeyWidgetId({ whyKey: item?.why_key, personaType, widgets });
          return (
            <WhyCard
              key={idx}
              $isSelected={idx === selectedIndex}
              onClick={() => handleCardClick(idx)}
              style={!hasContent ? { cursor: "default" } : {}}
            >
              {idx === selectedIndex && (
                <SelectedIndicator>
                  <CheckIcon sx={{ fontSize: 12 }} />
                </SelectedIndicator>
              )}
              <Typography variant="body2Medium" color="text.main">
                {formatWhyKeyLabel(item.why_key)}
              </Typography>
              <Typography variant="body1Regular" color="text.darker">
                {item.text}
              </Typography>
              {getRecCountForItem(item) > 0 && (
                <WhyCardRecSection>
                  <WhyCardRecLink>
                    <Typography variant="body1Medium" color="primary.main">
                      {getRecCountForItem(item)} Recommendation
                      {getRecCountForItem(item) !== 1 ? "s" : ""}
                    </Typography>
                    <ChevronRightIcon sx={{ fontSize: 14, color: "primary.main" }} />
                  </WhyCardRecLink>
                </WhyCardRecSection>
              )}
            </WhyCard>
          );
        })}
      </LeftPanel>

      {/* Right Panel: Analysis & Recommendations */}
      <RightPanel>
        <RightPanelTopSection>
          <RightPanelHeader>
            <RightPanelTitle>
              {/* <Icon name="ai" style={{ fontSize: 16 }} /> */}
              <MagicAiIcon width={16} height={24} />
              <Typography variant="subtitle2SemiBold" color="text.darker">
                {showAllRecs
                  ? `All recommendations (${recommendations?.length || 0})`
                  : "Analysis & Recommendations"}
              </Typography>
            </RightPanelTitle>
            {!showAllRecs && recommendations?.length > 0 && (
              <SwitchAllRecsLink onClick={toggleAllRecs}>
                <Repeat size={14} />
                <Typography variant="body1Medium" color="primary.main">
                  Switch to all recommendations
                </Typography>
              </SwitchAllRecsLink>
            )}
            {showAllRecs && (
              <SwitchAllRecsLink onClick={toggleAllRecs}>
                <Repeat size={14} />
                <Typography variant="body1Medium" color="primary.main">
                  Back to analysis
                </Typography>
              </SwitchAllRecsLink>
            )}
          </RightPanelHeader>

          {!showAllRecs && selectedItem && (
            <div>
              <Typography variant="body1Regular" color="text.main">
                Showing more details for:
              </Typography>
              <Typography variant="body1Regular" color="primary.main">
                {selectedItem.text}
              </Typography>
            </div>
          )}
        </RightPanelTopSection>

        {!showAllRecs && selectedItem && (
          <>
            {/* Chart Plot (if available for this why_key) */}
            {hasPlot && (
              <WhyHappenedPlot
                whyKey={selectedWhyKey}
                plotData={plotData}
                isLoading={isLoading}
                personaType={personaType}
                widgets={widgets}
              />
            )}

            {/* Recommendations matching the selected why_key */}
            {getRecsForWhyKey(selectedWhyKey)?.length > 0 ? (
              getRecsForWhyKey(selectedWhyKey).map((rec, idx) => {
                const label = rec.heading || rec.actionLabel;
                const description = rec.action || rec.actionDescription;
                const isTangible = rec.action_type === "Tangible" || rec.actionType === "Tangible";

                return (
                  <RecommendationCardOuter key={idx}>
                    <RecommendationCardNew>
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
                  </RecommendationCardOuter>
                );
              })
            ) : (
              <EmptyStateWithSVG text="No analysis and recommendation to show here" />
            )}
          </>
        )}

        {showAllRecs && (
          <>
            {/* <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                lineHeight: "18px",
                color: "#718096",
              }}
            >
              All recommendations for this insight
            </Typography> */}
            {recommendations?.length > 0 ? (
              recommendations.map((rec, idx) => {
                const label = rec.heading || rec.actionLabel;
                const description = rec.action || rec.actionDescription;
                const isTangible = rec.action_type === "Tangible" || rec.actionType === "Tangible";

                return (
                  <RecommendationCardOuter key={idx}>
                    <RecommendationCardNew>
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
                  </RecommendationCardOuter>
                );
              })
            ) : (
              <EmptyStateWithSVG text="No analysis and recommendation" subtext="to show here" />
            )}
          </>
        )}
      </RightPanel>
    </WhyHappenedContainer>
  );
};

export default WhyHappenedSection;
