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
} from "../../../../ManagerView/components/v3/V3FirstRow/styles";
import { V3_CARD_WIDTH, V3_CARD_GAP } from "../../../../ManagerView/components/v3/shared/styles";

import OrdersOverviewV3 from "../../../../ManagerView/components/v3/OrdersOverviewV3";
import TimeProbabilityV3 from "../../../../ManagerView/components/v3/TimeProbabilityV3";
import RecruiterOverviewCardV3 from "../RecruiterOverviewCardV3";
import WidgetLoader from "../../../../../../../../../components/common/WidgetLoader";

const ORDERS_OVERVIEW_ID = "predictive_analytics_orders_overview";
const TIME_PROBABILITY_ID = "predictive_analytics_time_n_probability_trend";
const RECRUITER_OVERVIEW_ID = "predictive_analytics_recruiter_overview";

const COMPONENT_MAP = {
  [ORDERS_OVERVIEW_ID]: OrdersOverviewV3,
  [TIME_PROBABILITY_ID]: TimeProbabilityV3,
  [RECRUITER_OVERVIEW_ID]: RecruiterOverviewCardV3,
};

// Recruiter-view specific component props (e.g. enable Status chip on Orders Overview).
const COMPONENT_PROPS = {
  [ORDERS_OVERVIEW_ID]: { showStatus: true },
  [TIME_PROBABILITY_ID]: {},
  [RECRUITER_OVERVIEW_ID]: {},
};

const CARD_WIDTHS = {
  [ORDERS_OVERVIEW_ID]: 480,
  [TIME_PROBABILITY_ID]: 480,
  [RECRUITER_OVERVIEW_ID]: 440,
};

// Recruiter order: Orders overview → Time & Probability → Recruiter Overview.
const ORDER = [ORDERS_OVERVIEW_ID, TIME_PROBABILITY_ID, RECRUITER_OVERVIEW_ID];

// Match by exact base ID, or by base + "_" prefix. Disambiguate when multiple base IDs share
// a common stem (e.g. `predictive_analytics_recruiter_overview` vs longer `_recruiter_orders_overview`).
const PRIORITIZED_BASE_IDS = [...ORDER].sort((a, b) => b.length - a.length);
const findKeyForBaseId = (keys, baseId) => {
  const exact = keys.find((k) => k === baseId);
  if (exact) return exact;
  return keys.find((k) => {
    if (!k.startsWith(baseId + "_")) return false;
    const longer = PRIORITIZED_BASE_IDS.find(
      (other) => other !== baseId && other.length > baseId.length && k.startsWith(other)
    );
    return !longer;
  });
};

const RecruiterV3FirstRow = ({ widgetDataMap, loaders, filters, onFilterChange }) => {
  const [scrollIndex, setScrollIndex] = useState(0);
  const [vpWidth, setVpWidth] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const cards = ORDER.map((id) => {
    const Component = COMPONENT_MAP[id];
    const extraProps = COMPONENT_PROPS[id] || {};
    const matchedKey = findKeyForBaseId(Object.keys(widgetDataMap || {}), id);
    const data = matchedKey ? widgetDataMap[matchedKey] : null;
    const isLoading = matchedKey ? !!loaders?.[matchedKey] : false;
    const width = CARD_WIDTHS[id] || V3_CARD_WIDTH;
    return { id, Component, data, isLoading, width, extraProps };
  });

  const totalCards = cards.length;
  // Sum of the declared slot widths — used only as a fallback before the DOM is measured.
  const declaredTrackWidth =
    cards.reduce((acc, c) => acc + c.width, 0) + (totalCards - 1) * V3_CARD_GAP;

  // Measure the REAL rendered track + viewport widths. The summed slot widths under-report
  // when a card (e.g. RecruiterOverviewCardV3) renders wider than its declared slot, which
  // made maxOffset too small so the last card stayed clipped at the end of scroll. Re-measure
  // on resize and whenever the cards/data change (post-load sizes differ from skeletons).
  useEffect(() => {
    const update = () => {
      if (viewportRef.current) setVpWidth(viewportRef.current.offsetWidth);
      if (trackRef.current) setTrackWidth(trackRef.current.scrollWidth);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [widgetDataMap, loaders]);

  const totalTrackWidth = trackWidth || declaredTrackWidth;
  const maxOffset = Math.max(0, totalTrackWidth - vpWidth);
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
        <CarouselTrack ref={trackRef} offset={offset}>
          {cards.map(({ id, Component, data, isLoading, width, extraProps }) => (
            <CardSlot key={id} $width={width}>
              {isLoading ? (
                <LoadingCard>
                  <WidgetLoader />
                </LoadingCard>
              ) : (
                <Component
                  data={data}
                  filters={filters}
                  onFilterChange={onFilterChange}
                  {...extraProps}
                />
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

export default RecruiterV3FirstRow;
