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

  if (totalCards === 0) {
    return null;
  }

  return (
    <QuickInsightsContainer>
      <Header>
        <InfoContainer>
          <TitleText>{totalCards + " " + (config?.title || "Quick Insights for you")}</TitleText>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19.6204 8.37675L14.4736 6.52383L12.5517 0.397491C12.5154 0.282419 12.4421 0.181707 12.3425 0.110159C12.243 0.0386124 12.1225 0 11.9988 0C11.875 0 11.7545 0.0386124 11.655 0.110159C11.5555 0.181707 11.4822 0.282419 11.4458 0.397491L9.52453 6.52383L4.3771 8.37675C4.26642 8.41671 4.17096 8.48865 4.10354 8.58292C4.03613 8.6772 4 8.78927 4 8.9041C4 9.01893 4.03613 9.13101 4.10354 9.22528C4.17096 9.31955 4.26642 9.3915 4.3771 9.43146L9.52221 11.2838L11.4441 17.5969C11.4795 17.7133 11.5526 17.8154 11.6526 17.8881C11.7525 17.9607 11.874 18 11.9988 18C12.1235 18 12.245 17.9607 12.345 17.8881C12.4449 17.8154 12.518 17.7133 12.5534 17.5969L14.4759 11.2838L19.621 9.43146C19.7322 9.39193 19.8281 9.32012 19.8959 9.22575C19.9637 9.13138 20.0001 9.01903 20 8.90391C19.9999 8.78879 19.9635 8.67647 19.8956 8.58217C19.8277 8.48788 19.7316 8.41616 19.6204 8.37675Z"
              fill="url(#paint0_linear_20_124017)"
              style={{ mixBlendMode: "hard-light" }}
            />
            <path
              d="M7.59502 16.4467L6.15838 16.0188L5.59938 14.3689C5.56362 14.2629 5.48556 14.1694 5.37724 14.1028C5.26891 14.0361 5.13635 14 5 14C4.86365 14 4.73109 14.0361 4.62276 14.1028C4.51444 14.1694 4.43638 14.2629 4.40062 14.3689L3.84162 16.0188L2.40498 16.4467C2.28611 16.4823 2.18359 16.5462 2.1112 16.63C2.0388 16.7138 2 16.8134 2 16.9155C2 17.0175 2.0388 17.1171 2.1112 17.2009C2.18359 17.2847 2.28611 17.3487 2.40498 17.3842L3.83416 17.8107L4.39752 19.6216C4.43118 19.7297 4.50874 19.8256 4.6179 19.8942C4.72706 19.9628 4.86154 20 5 20C5.13846 20 5.27294 19.9628 5.3821 19.8942C5.49126 19.8256 5.56882 19.7297 5.60248 19.6216L6.16583 17.8107L7.59502 17.3842C7.71389 17.3487 7.81641 17.2847 7.8888 17.2009C7.9612 17.1171 8 17.0175 8 16.9155C8 16.8134 7.9612 16.7138 7.8888 16.63C7.81641 16.5462 7.71389 16.4823 7.59502 16.4467Z"
              fill="url(#paint1_linear_20_124017)"
              style={{ mixBlendMode: "hard-light" }}
            />
            <path
              d="M5.5943 2.41708L4.12577 1.87386L3.58244 0.405623C3.53845 0.286606 3.45904 0.183922 3.35491 0.1114C3.25077 0.038878 3.12691 0 3 0C2.87309 0 2.74923 0.038878 2.64509 0.1114C2.54096 0.183922 2.46155 0.286606 2.41756 0.405623L1.87361 1.87386L0.405702 2.41708C0.286662 2.46106 0.183959 2.54046 0.111422 2.64457C0.0388862 2.74869 0 2.87253 0 2.99941C0 3.1263 0.0388862 3.25013 0.111422 3.35425C0.183959 3.45836 0.286662 3.53776 0.405702 3.58174L1.87361 4.12496L2.41756 5.5932C2.46128 5.71249 2.54059 5.81547 2.64476 5.88823C2.74893 5.96098 2.87293 6 3 6C3.12707 6 3.25107 5.96098 3.35524 5.88823C3.45941 5.81547 3.53872 5.71249 3.58244 5.5932L4.12577 4.12496L5.5943 3.58174C5.71334 3.53776 5.81604 3.45836 5.88858 3.35425C5.96111 3.25013 6 3.1263 6 2.99941C6 2.87253 5.96111 2.74869 5.88858 2.64457C5.81604 2.54046 5.71334 2.46106 5.5943 2.41708Z"
              fill="url(#paint2_linear_20_124017)"
              style={{ mixBlendMode: "hard-light" }}
            />
            <defs>
              <linearGradient
                id="paint0_linear_20_124017"
                x1="24.2945"
                y1="-4.72524"
                x2="-14.2239"
                y2="15.9478"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.0517907" stopColor="#1976D2" />
                <stop offset="0.360406" stopColor="#283593" />
                <stop offset="1" stopColor="#EC407A" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_20_124017"
                x1="9.61044"
                y1="12.4249"
                x2="-4.02402"
                y2="20.6573"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.0517907" stopColor="#1976D2" />
                <stop offset="0.360406" stopColor="#283593" />
                <stop offset="1" stopColor="#EC407A" />
              </linearGradient>
              <linearGradient
                id="paint2_linear_20_124017"
                x1="7.61044"
                y1="-1.57508"
                x2="-6.02402"
                y2="6.65732"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.0517907" stopColor="#1976D2" />
                <stop offset="0.360406" stopColor="#283593" />
                <stop offset="1" stopColor="#EC407A" />
              </linearGradient>
            </defs>
          </svg>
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
