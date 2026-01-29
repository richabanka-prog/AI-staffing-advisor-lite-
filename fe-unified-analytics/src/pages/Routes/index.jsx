import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import { Fallback } from "./styles";

import {
  SMP_JOB_INGESTION_ROUTE_IDENTIFIER,
  MEDIA_PLANNER_ROUTE,
  STAFFING_ANALYTICS_ROUTE,
  SOCIAL_ANALYTICS_ROUTE,
  PREDICTIVE_ANALYTICS_ROUTE,
  CAMPAIGN_MARGIN_ROUTE,
  APPLY_ANALYTICS_ROUTE,
  SCHEDULES_ROUTE,
  MARKET_INSIGHTS_ROUTE,
  CAREER_SITE_ROUTE,
  CRM_ROUTE,
  OVERVIEW_ROUTE,
  JOB_SITE_ROUTE,
  CONVERSATIONAL_AI_FEEDBACK_ROUTE,
  ERROR_ROUTE,
  REPORTS_ROUTE,
  PROGRAMMATIC_ROUTE,
  NOT_FOUND_ROUTE,
  CHATBOT_ANALYTICS_ROUTE,
  ROADMAP_ROUTE,
} from "../../constants/AppRoutes";

const JobFeedInjestion = lazy(() => import("../../pages/JobFeedInjestion"));
const MediaPlanner = lazy(() => import("../../modules/mediaplanner"));
import StaffingAnalytics from "../StaffingAnalytics";
import SocialAnalytics from "../SocialAnalytics";
import PredictiveAnalytics from "../PredictiveAnalytics";
import CampaignMargin from "../../pages/CampaignMargin";
import ApplyAnalytics from "../ApplyAnalytics";
import Schedules from "../Schedules";
import MarketInsights from "../MarketInsights";
import CareerAndJobSite from "../CareerAndJobSite";
import CRM from "../CRM";
import Overview from "../Overview";
import ConvAIFeedback from "../ConvAIFeedback";
import ErrorPage from "../Error";
import Reports from "../Reports";
import Programmatic from "../Programmatic";
import ChatbotAnalytics from "../ChatbotAnalytics";
import Roadmap from "../Roadmap";

import Loader from "../../components/common/Loader";
import Nav from "../Reports/Nav";

import { PROGRAMMATIC_IDENTIFIERS, OVERVIEW_IDENTIFIERS } from "../../constants/AppConstants";
import { useGlobalDataStore } from "../../stores/global";

const RoutesPage = ({
  roadmapFeatures,
  roadmapIframeDetails,
  setRoadmapIframeDetails,
  setSeenRoadmapFeatures,
}) => {
  let [searchParams] = useSearchParams();

  const { products } = useGlobalDataStore(useShallow((state) => ({
    products: state.products,
  })));

  const defaultRoute = (() => {
    if (!products?.length) return "";
    const programmatic = products.find(
      (item) => item?.productKey === PROGRAMMATIC_IDENTIFIERS.productKey
    );
    const overview = products.find(
      (item) => item?.productKey === OVERVIEW_IDENTIFIERS.productKey
    );
    if (!!programmatic) return programmatic.route;
    if (!!overview) return overview.route;
    return products[0].route;
  })();

  return (
    <Routes>
      <Route
        path={SMP_JOB_INGESTION_ROUTE_IDENTIFIER}
        element={
          <Suspense
            fallback={
              <Fallback>
                <Loader size="medium" />
              </Fallback>
            }
          >
            <JobFeedInjestion />
          </Suspense>
        }
      />
      <Route
        path={`${MEDIA_PLANNER_ROUTE}/*`}
        element={
          <Suspense
            fallback={
              <Fallback>
                <Loader size="medium" />
              </Fallback>
            }
          >
            <MediaPlanner />
          </Suspense>
        }
      />
      <Route path={SCHEDULES_ROUTE} element={<Schedules />} />
      <Route path={STAFFING_ANALYTICS_ROUTE} element={<StaffingAnalytics />} />
      <Route path={`${MARKET_INSIGHTS_ROUTE}/*`} element={<MarketInsights />} />
      <Route path={SOCIAL_ANALYTICS_ROUTE} element={<SocialAnalytics />} />
      <Route path={`${PREDICTIVE_ANALYTICS_ROUTE}/*`} element={<PredictiveAnalytics />} />
      <Route path={CAMPAIGN_MARGIN_ROUTE} element={<CampaignMargin />} />
      <Route path={APPLY_ANALYTICS_ROUTE} element={<ApplyAnalytics />} />
      <Route path={CAREER_SITE_ROUTE} element={<CareerAndJobSite />} />
      <Route path={CRM_ROUTE} element={<CRM />} />
      <Route path={OVERVIEW_ROUTE} element={<Overview />} />
      <Route path={JOB_SITE_ROUTE} element={<CareerAndJobSite />} />
      <Route path={CHATBOT_ANALYTICS_ROUTE} element={<ChatbotAnalytics />} />
      <Route path={CONVERSATIONAL_AI_FEEDBACK_ROUTE} element={<ConvAIFeedback />} />
      <Route path={ERROR_ROUTE} element={<ErrorPage />} />
      <Route
        path={ROADMAP_ROUTE}
        element={
          <Roadmap
            roadmapFeatures={roadmapFeatures}
            roadmapIframeDetails={roadmapIframeDetails}
            setRoadmapIframeDetails={setRoadmapIframeDetails}
            setSeenRoadmapFeatures={setSeenRoadmapFeatures}
          />
        }
      />
      <Route path={`${REPORTS_ROUTE}/*`} element={<Reports />} />
      <Route path={`${PROGRAMMATIC_ROUTE}/*`} element={<Programmatic />} />
      {
        !!products?.length && (
          <>
            <Route path="/" exact element={<Nav to={`${defaultRoute}?${searchParams.toString()}`} />} />
            <Route path="*" element={<Navigate to={NOT_FOUND_ROUTE} />} />
          </>
        )
      }
    </Routes>
  );
}

export default RoutesPage;
