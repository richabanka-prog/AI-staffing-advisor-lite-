import React, { useState, useRef, useEffect, useCallback } from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

import {
  RowContainer,
  CarouselViewport,
  CarouselTrack,
  PrevButtonOverlay,
  NextButtonOverlay,
  PrevButton,
  NextButton,
  CardSlot,
  LoadingCard,
} from "./styles";
import { V3_CARD_WIDTH, V3_CARD_GAP } from "../shared/styles";

import OrdersOverviewV3 from "../OrdersOverviewV3";
import PerformanceOverviewV3 from "../PerformanceOverviewV3";
import TimeProbabilityV3 from "../TimeProbabilityV3";
import WidgetLoader from "../../../../../../../../../components/common/WidgetLoader";

const ORDERS_OVERVIEW_ID = "predictive_analytics_orders_overview";
const PERFORMANCE_OVERVIEW_ID = "predictive_analytics_manager_overview";
const TIME_PROBABILITY_ID = "predictive_analytics_time_n_probability_trend";

const COMPONENT_MAP = {
  [ORDERS_OVERVIEW_ID]: OrdersOverviewV3,
  [PERFORMANCE_OVERVIEW_ID]: PerformanceOverviewV3,
  [TIME_PROBABILITY_ID]: TimeProbabilityV3,
};

// Per-card width overrides — Performance Overview needs more horizontal room for its 3-column layout
const CARD_WIDTHS = {
  [ORDERS_OVERVIEW_ID]: 480,
  [PERFORMANCE_OVERVIEW_ID]: 560,
  [TIME_PROBABILITY_ID]: 480,
};

const ORDER = [ORDERS_OVERVIEW_ID, PERFORMANCE_OVERVIEW_ID, TIME_PROBABILITY_ID];

const V3FirstRow = ({ widgetDataMap, loaders, filters, onFilterChange }) => {
  const [scrollIndex, setScrollIndex] = useState(0);
  const [vpWidth, setVpWidth] = useState(0);
  const viewportRef = useRef(null);

  useEffect(() => {
    const update = () => {
      if (viewportRef.current) setVpWidth(viewportRef.current.offsetWidth);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const cards = ORDER.map((id) => {
    const Component = COMPONENT_MAP[id];
    // Match by prefix on the base id — backend widgetId may carry any suffix; we don't manipulate it.
    const matchedKey = Object.keys(widgetDataMap || {}).find(
      (k) => k === id || k.startsWith(id + "_")
    );
    const data = matchedKey ? widgetDataMap[matchedKey] : null;
    const isLoading = matchedKey ? !!loaders?.[matchedKey] : false;
    const width = CARD_WIDTHS[id] || V3_CARD_WIDTH;
    return { id, Component, data, isLoading, width };
  });

  const totalCards = cards.length;
  const totalTrackWidth =
    cards.reduce((acc, c) => acc + c.width, 0) + (totalCards - 1) * V3_CARD_GAP;
  const maxOffset = Math.max(0, totalTrackWidth - vpWidth);
  // Step size = avg card width + gap (good enough for paginated scroll)
  const avgCardWidth = totalCards > 0 ? totalTrackWidth / totalCards : V3_CARD_WIDTH;
  const stepSize = avgCardWidth + V3_CARD_GAP;
  const maxIndex = Math.max(0, Math.ceil(maxOffset / stepSize));
  const rawOffset = scrollIndex * stepSize;
  const offset = -Math.min(rawOffset, maxOffset);
  const canGoPrev = scrollIndex > 0;
  const canGoNext = scrollIndex < maxIndex;

  const handleNext = useCallback(() => {
    setScrollIndex((p) => Math.min(p + 1, maxIndex));
  }, [maxIndex]);
  const handlePrev = useCallback(() => {
    setScrollIndex((p) => Math.max(p - 1, 0));
  }, []);

  return (
    <RowContainer>
      <CarouselViewport ref={viewportRef}>
        <CarouselTrack offset={offset}>
          {cards.map(({ id, Component, data, isLoading, width }) => (
            <CardSlot key={id} $width={width}>
              {isLoading ? (
                <LoadingCard>
                  <WidgetLoader />
                </LoadingCard>
              ) : (
                <Component data={data} filters={filters} onFilterChange={onFilterChange} />
              )}
            </CardSlot>
          ))}
        </CarouselTrack>

        <PrevButtonOverlay $visible={canGoPrev}>
          <PrevButton onClick={handlePrev} aria-label="Previous">
            <ChevronLeftIcon />
          </PrevButton>
        </PrevButtonOverlay>

        <NextButtonOverlay $visible={canGoNext}>
          <NextButton onClick={handleNext} aria-label="Next">
            <ChevronRightIcon />
          </NextButton>
        </NextButtonOverlay>
      </CarouselViewport>
    </RowContainer>
  );
};

export default V3FirstRow;
