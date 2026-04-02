import React, { useState, useMemo, useCallback } from "react";
import { useShallow } from "zustand/react/shallow";
import { Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Repeat } from "lucide-react";

import Icon from "../../../../../components/common/Icon";
import { useGlobalFiltersStore } from "../../../../../stores/global";
import { useFetchWidgetData } from "../../../../../api/common";
import {
  buildWhyKeyPlotPayload,
  WHY_KEY_WIDGET_MAP,
  RECRUITER_WHY_KEY_WIDGET_MAP,
} from "../helpers";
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
        ))}
      </LeftPanel>

      {/* Right Panel: Analysis & Recommendations */}
      <RightPanel>
        <RightPanelTopSection>
          <RightPanelHeader>
            <RightPanelTitle>
              <Icon name="ai" style={{ fontSize: 16 }} />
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
