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
} from "../../../ManagerView/components/v3/V3FirstRow/styles";
import { V3_CARD_WIDTH, V3_CARD_GAP } from "../../../ManagerView/components/v3/shared/styles";

import OrdersOverviewV3 from "../../../ManagerView/components/v3/OrdersOverviewV3";
import PerformanceOverviewV3 from "../../../ManagerView/components/v3/PerformanceOverviewV3";
import TimeProbabilityV3 from "../../../ManagerView/components/v3/TimeProbabilityV3";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";

// Base widget identifiers (BE may suffix with _pre_prod / etc — we match by prefix).
const ORDERS_OVERVIEW_ID = "predictive_analytics_orders_overview";
const TIME_PROBABILITY_ID = "predictive_analytics_time_n_probability_trend";
// TA Lead's Performance Overview lives under the generic `predictive_analytics_overview` identifier.
const PERFORMANCE_OVERVIEW_ID = "predictive_analytics_overview";

const COMPONENT_MAP = {
  [ORDERS_OVERVIEW_ID]: OrdersOverviewV3,
  [TIME_PROBABILITY_ID]: TimeProbabilityV3,
  [PERFORMANCE_OVERVIEW_ID]: PerformanceOverviewV3,
};

// TA Lead-specific component props (e.g. card title overrides)
const COMPONENT_PROPS = {
  [ORDERS_OVERVIEW_ID]: { title: "Risky Orders overview" },
  [TIME_PROBABILITY_ID]: {},
  [PERFORMANCE_OVERVIEW_ID]: {},
};

// Per-card width — Performance Overview needs more horizontal room for its 3-column layout.
const CARD_WIDTHS = {
  [ORDERS_OVERVIEW_ID]: 480,
  [TIME_PROBABILITY_ID]: 480,
  [PERFORMANCE_OVERVIEW_ID]: 560,
};

// TA Lead order: Risky Orders overview → Time & Probability → Performance overview.
const ORDER = [ORDERS_OVERVIEW_ID, TIME_PROBABILITY_ID, PERFORMANCE_OVERVIEW_ID];

const matchesId = (key, baseId) => key === baseId || key.startsWith(baseId + "_");

// `predictive_analytics_overview` is a prefix of `predictive_analytics_overview_*` — but
// unfortunately also of `predictive_analytics_overview_*` only (no other widget shares that
// prefix in the response). We still need a guard so it doesn't accidentally swallow
// `predictive_analytics_orders_overview` (which it would not, since "orders" doesn't start with "overview").
// Order of matching matters when multiple base IDs could match the same key — we prefer the
// most specific (longest) base ID. Sort by length descending.
const PRIORITIZED_BASE_IDS = [...ORDER].sort((a, b) => b.length - a.length);

const findKeyForBaseId = (keys, baseId) => {
  // Try exact base match first.
  const exact = keys.find((k) => k === baseId);
  if (exact) return exact;
  // Then prefix match — but only if no longer base ID also matches the same key.
  return keys.find((k) => {
    if (!k.startsWith(baseId + "_")) return false;
    // Reject if this key matches a longer base ID (more specific).
    const longerMatch = PRIORITIZED_BASE_IDS.find(
      (other) => other !== baseId && other.length > baseId.length && matchesId(k, other)
    );
    return !longerMatch;
  });
};

const TALeadV3FirstRow = ({ widgetDataMap, loaders, filters, onFilterChange }) => {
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
    const extraProps = COMPONENT_PROPS[id] || {};
    const matchedKey = findKeyForBaseId(Object.keys(widgetDataMap || {}), id);
    const data = matchedKey ? widgetDataMap[matchedKey] : null;
    const isLoading = matchedKey ? !!loaders?.[matchedKey] : false;
    const width = CARD_WIDTHS[id] || V3_CARD_WIDTH;
    return { id, Component, data, isLoading, width, extraProps };
  });

  const totalCards = cards.length;
  const totalTrackWidth =
    cards.reduce((acc, c) => acc + c.width, 0) + (totalCards - 1) * V3_CARD_GAP;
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
        <CarouselTrack offset={offset}>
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

export default TALeadV3FirstRow;
