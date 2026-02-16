import { useState, useRef, useCallback, useEffect } from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import {
  QuickInsightsContainer,
  Header,
  InfoContainer,
  TitleText,
  ViewAllContainer,
  CarouselViewport,
  CarouselTrack,
  NextButtonOverlay,
  NextButton,
  PrevButtonOverlay,
  PrevButton,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import Card from "./Card";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const CARD_GAP = 16;
const MIN_CARD_WIDTH = 340;

const QuickInsights = ({ data, config, onDetailedInsights }) => {
  const [scrollIndex, setScrollIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [cardWidth, setCardWidth] = useState(MIN_CARD_WIDTH);
  const [vpWidth, setVpWidth] = useState(0);
  const viewportRef = useRef(null);

  useEffect(() => {
    const updateLayout = () => {
      if (viewportRef.current) {
        const width = viewportRef.current.offsetWidth;
        const count = Math.max(1, Math.floor((width + CARD_GAP) / (MIN_CARD_WIDTH + CARD_GAP)));
        const computedCardWidth = (width - (count - 1) * CARD_GAP) / count;
        setVisibleCards(count);
        setCardWidth(computedCardWidth);
        setVpWidth(width);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const totalCards = data?.length || 0;
  const maxIndex = Math.max(0, totalCards - visibleCards);
  const canGoNext = scrollIndex < maxIndex;
  const canGoPrev = scrollIndex > 0;

  const handleNext = useCallback(() => {
    setScrollIndex((prev) => Math.min(prev + 1, maxIndex));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setScrollIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const totalTrackWidth = totalCards * cardWidth + (totalCards - 1) * CARD_GAP;
  const maxOffset = Math.max(0, totalTrackWidth - vpWidth);
  const rawOffset = scrollIndex * (cardWidth + CARD_GAP);
  const offset = -Math.min(rawOffset, maxOffset);

  return (
    <QuickInsightsContainer>
      <Header>
        <InfoContainer>
          <TitleText>{config?.title || "Quick Insights for you"}</TitleText>
          <Icon name="ai" />
        </InfoContainer>
        <ViewAllContainer onClick={() => onDetailedInsights?.()}>
          View all insights
          <ArrowForwardIcon sx={{ fontSize: 20 }} />
        </ViewAllContainer>
      </Header>

      {!!data?.length ? (
        <CarouselViewport ref={viewportRef}>
          <CarouselTrack offset={offset}>
            {data.map((insight, idx) => (
              <Card
                key={insight["Heading"] || idx}
                insight={insight}
                onClick={() => onDetailedInsights?.(insight)}
                cardWidth={cardWidth}
              />
            ))}
          </CarouselTrack>
        </CarouselViewport>
      ) : (
        <EmptyStateWithSVG />
      )}

      <PrevButtonOverlay visible={canGoPrev}>
        <PrevButton onClick={handlePrev} aria-label="Previous insights">
          <ChevronLeftIcon />
        </PrevButton>
      </PrevButtonOverlay>

      <NextButtonOverlay visible={canGoNext}>
        <NextButton onClick={handleNext} aria-label="Next insights">
          <ChevronRightIcon />
        </NextButton>
      </NextButtonOverlay>
    </QuickInsightsContainer>
  );
};

export default QuickInsights;
