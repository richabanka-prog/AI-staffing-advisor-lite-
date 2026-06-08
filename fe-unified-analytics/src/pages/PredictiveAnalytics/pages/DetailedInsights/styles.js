import styled from "styled-components";

export const DetailedInsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  /* Make THIS element the scroll container so the padding-bottom is reachable. It mounts as a flex
     child of PredictiveAnalyticsContainer (in-place from the Insights tab) or inside the route
     wrapper div (InsightDetailsWrapper) — both are flex / definite-height parents. flex:1 +
     min-height:0 lets it fill the remaining space and scroll internally (the flex min-height:0
     idiom), instead of growing unbounded and letting an ancestor clip the bottom. Mirrors the
     working OverviewContainer / Analytics ContentContainer pattern. */
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  /* No height:100% — let Body grow to its content so the parent DetailedInsightsContainer scrolls
     (and its padding-bottom stays reachable). Capping Body at 100% would make its own content
     overflow/clip instead of the container scrolling. */
`;
export const BackContainer = styled.div`
  display: flex;
  align-items: center;
  align-self: baseline;
  gap: 0.5rem;
  cursor: pointer;
`;
export const BackText = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #303f9f;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 0.8rem;
  background: ${({ bgColor }) => bgColor};
`;
export const TitleSubtitle = styled.div`
  display: flex;
  flex-direction: column;
`;
export const Title = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #3d4759;
`;
export const Subtitle = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;

export const TopRow = styled.div`
  background: #fff;
  display: flex;
  gap: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  align-items: center;
  padding: 24px;
  padding-right: 32px;
`;

export const TopCol = styled.div`
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: 8px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const TopDivider = styled.span`
  width: 1px;
  height: 72px;
  background: #e2e8f0;
  flex-shrink: 0;
`;

export const TopLabel = styled.div`
  color: #718096;
  font-size: 16px;
  font-weight: 400;
`;

export const TopValue = styled.div`
  color: #1a202c;
  font-size: 14px;
  font-weight: 400;
`;

export const Section = styled.div`
  background: #fff;
  padding: 1rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SectionContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const SectionTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3d4759;
`;

export const SectionText = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 400;
`;

export const List = styled.ol`
  color: #3d4759;
  font-size: 14px;
  font-weight: 400;
  list-style: disc;
  padding-left: 1.5rem;
`;

export const RecommendationsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const RecommendationsTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

export const RecommendationCard = styled.div`
  border: 1.5px solid #b5d0ff;
  border-radius: 10px;
  padding: 1rem;
  background: #fcfcff;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
`;

export const RecommendationIcon = styled.div`
  font-size: 20px;
  color: #6e78d9;
  margin-top: 2px;
`;

export const RecommendationContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const RecommendationTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3d4759;
`;

export const RecommendationText = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 400;
`;
export const ImmediateFix = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  padding: 4px 8px;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  min-height: 40vh;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
`;

// ── Order Highlights ──
export const OrderHighlightsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
`;

export const OrderHighlightsOuter = styled.div`
  border-radius: 8px;
  padding: 1px;
  background: linear-gradient(301.12deg, #1976d2 -16.61%, #283593 43.06%, #ec407a 166.73%);
`;

export const OrderHighlightsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #e8eaf6;
  // background: linear-gradient(0deg, #e8eaf66e, #e8eaf66e), #ffffff;
  border-radius: 7px;
`;

export const OrderHighlightsText = styled.div`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #3d4759;
`;

// ── Assigned To & Recommended Reallocation ──
export const AssignedToContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
`;

export const AssignedToSection = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

export const AssignedToSplitContainer = styled.div`
  display: flex;
  gap: 24px;
`;

export const AssignedToLeftPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const AssignedToRightPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const MetricWithSparkline = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1 1 0;
`;

export const SparklineWrapper = styled.div`
  width: 120px;
  height: 60px;
  flex-shrink: 0;
  .highcharts-container {
    overflow: visible !important;
  }
`;

export const ReallocationSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

export const ReallocationTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: #303f9f;
`;

export const ReallocationSubtext = styled.div`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  color: #718096;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const ReallocationChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const ReallocationChip = styled.div`
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f7fafc;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: #1a202c;
`;

export const MetricRow = styled.div`
  display: flex;
  gap: 24px;
`;

export const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricLabel = styled.div`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: #718096;
`;

export const MetricValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: #1a202c;
`;

export const MetricBenchmark = styled.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: #718096;
`;

export const PredictedImpactBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #ede7f6;
  border-radius: 8px;
  border: 1px solid #d1c4e9;
`;

export const PredictedImpactText = styled.div`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  color: #3d4759;
`;
