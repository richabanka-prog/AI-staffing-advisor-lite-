import WidgetLoader from "../../../../components/common/WidgetLoader";
import {
  TALeadViewContainer,
  ColumnsWrapper,
  LeftColumn,
  RightColumn,
  Row,
  LoadingContainer,
} from "../../pages/Overview/styles";
import { HeaderSkeletonRow, HeaderTitleSkeleton, HeaderPillSkeleton } from "./styles";

/**
 * Skeleton-first loading placeholder for the Predictive Analytics page.
 *
 * Renders the same white card + `|||` shimmer (<WidgetLoader/>) the widgets show
 * during their per-widget data fetch, laid out to mirror the persona's real Overview
 * grid. This bridges the two previously-blank windows — (1) while `hierarchy` is null
 * and (2) while the dashboard widget-LIST is in flight — so the loading indicator is
 * continuous (Suspense spinner -> this skeleton -> per-widget loaders -> real widgets)
 * with near-zero layout shift.
 *
 * Purely presentational: no `key`, no router/state coupling, so it never interferes
 * with the persona key-remount invariant (PREDICTIVE_ANALYTICS_V3_CONTEXT.md §5 #11).
 *
 * @param {"ta_lead"|"manager"|"recruiter"} [variant="ta_lead"] - card count / column split.
 * @param {boolean} [showHeader=false] - render a lightweight header skeleton (title + persona pill).
 */
const PALoadingSkeleton = ({ variant = "ta_lead", showHeader = false }) => {
  const header = showHeader ? (
    <HeaderSkeletonRow>
      <HeaderTitleSkeleton />
      <div style={{ marginLeft: "auto" }} />
      <HeaderPillSkeleton />
    </HeaderSkeletonRow>
  ) : null;

  // TA Lead: wide first row -> ColumnsWrapper (LeftColumn 2 stacked cards / RightColumn 1 tall card),
  // mirroring views/TALeadView/index.jsx.
  if (variant !== "manager" && variant !== "recruiter") {
    return (
      <>
        {header}
        <TALeadViewContainer>
          <LoadingContainer style={{ minHeight: "180px" }}>
            <WidgetLoader />
          </LoadingContainer>
          <ColumnsWrapper>
            <LeftColumn>
              <LoadingContainer style={{ minHeight: "520px" }}>
                <WidgetLoader />
              </LoadingContainer>
              <LoadingContainer style={{ minHeight: "488px" }}>
                <WidgetLoader />
              </LoadingContainer>
            </LeftColumn>
            <RightColumn>
              <LoadingContainer style={{ minHeight: "1024px" }}>
                <WidgetLoader />
              </LoadingContainer>
            </RightColumn>
          </ColumnsWrapper>
        </TALeadViewContainer>
      </>
    );
  }

  // Manager / Recruiter: V3 first-row card + a row of widget cards, mirroring the
  // <V3FirstRow/> + widgets.map(...) grid in those views.
  return (
    <>
      {header}
      <TALeadViewContainer>
        <LoadingContainer style={{ minHeight: "180px" }}>
          <WidgetLoader />
        </LoadingContainer>
        <Row>
          <LoadingContainer style={{ minHeight: "350px" }}>
            <WidgetLoader />
          </LoadingContainer>
          <LoadingContainer style={{ minHeight: "350px" }}>
            <WidgetLoader />
          </LoadingContainer>
        </Row>
      </TALeadViewContainer>
    </>
  );
};

export default PALoadingSkeleton;
