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
  PLATFORM_ANALYTICS_ROUTE,
  SOURCER_PERFORMANCE_ROUTE,
  TEAM_PERFORMANCE_ROUTE,
  HCA_ROUTE,
} from "../constants/AppRoutes";

const JobFeedInjestion = lazy(() => import("./JobFeedInjestion"));
const MediaPlanner = lazy(() => import("../modules/mediaplanner"));
const PredictiveAnalytics = lazy(() => import("./PredictiveAnalytics"));
const StaffingAnalytics = lazy(() => import("./StaffingAnalytics"));
const SocialAnalytics = lazy(() => import("./SocialAnalytics"));
const CampaignMargin = lazy(() => import("./CampaignMargin"));
const ApplyAnalytics = lazy(() => import("./ApplyAnalytics"));
const Schedules = lazy(() => import("./Schedules"));
const MarketInsights = lazy(() => import("./MarketInsights"));
const CareerAndJobSite = lazy(() => import("./CareerAndJobSite"));
const CRM = lazy(() => import("./CRM"));
const Overview = lazy(() => import("./Overview"));
const ConvAIFeedback = lazy(() => import("./ConvAIFeedback"));
const ErrorPage = lazy(() => import("./Error"));
const Reports = lazy(() => import("./Reports"));
const Programmatic = lazy(() => import("./Programmatic"));
const ChatbotAnalytics = lazy(() => import("./ChatbotAnalytics"));
const Roadmap = lazy(() => import("./Roadmap"));
const HCA = lazy(() => import("./HCA"));
const PlatformAnalytics = lazy(() => import("./PlatformAnalytics"));
const SourcerPerformance = lazy(() => import("./SourcerPerformance"));
const TeamPerformance = lazy(() => import("./TeamPerformance"));

import Loader from "../components/common/Loader";
import Nav from "./Reports/Nav";

import { PROGRAMMATIC_IDENTIFIERS, OVERVIEW_IDENTIFIERS } from "../constants/AppConstants";
import { useGlobalDataStore } from "../stores/global";

const SuspendedRoute = ({ children }) => {
  return (
    <Suspense
      fallback={
        <Fallback>
          <Loader size="medium" />
        </Fallback>
      }
    >
      {children}
    </Suspense>
  );
};

const RoutesPage = ({
  roadmapFeatures,
  roadmapIframeDetails,
  setRoadmapIframeDetails,
  setSeenRoadmapFeatures,
  onCopilotOpen,
  onCopilotQuery,
}) => {
  let [searchParams] = useSearchParams();

  const { products } = useGlobalDataStore(
    useShallow((state) => ({
      products: state.products,
    }))
  );

  const defaultRoute = (() => {
    if (!products?.length) return "";
    const programmatic = products.find(
      (item) => item?.productKey === PROGRAMMATIC_IDENTIFIERS.productKey
    );
    const overview = products.find((item) => item?.productKey === OVERVIEW_IDENTIFIERS.productKey);
    if (!!programmatic) return programmatic.route;
    if (!!overview) return overview.route;
    return products[0].route;
  })();

  return (
    <Routes>
      <Route
        path={SMP_JOB_INGESTION_ROUTE_IDENTIFIER}
        element={
          <SuspendedRoute>
            <JobFeedInjestion />
          </SuspendedRoute>
        }
      />
      <Route
        path={`${MEDIA_PLANNER_ROUTE}/*`}
        element={
          <SuspendedRoute>
            <MediaPlanner />
          </SuspendedRoute>
        }
      />
      <Route
        path={SCHEDULES_ROUTE}
        element={
          <SuspendedRoute>
            <Schedules />
          </SuspendedRoute>
        }
      />
      <Route
        path={STAFFING_ANALYTICS_ROUTE}
        element={
          <SuspendedRoute>
            <StaffingAnalytics />
          </SuspendedRoute>
        }
      />
      <Route
        path={`${MARKET_INSIGHTS_ROUTE}/*`}
        element={
          <SuspendedRoute>
            <MarketInsights />
          </SuspendedRoute>
        }
      />
      <Route
        path={SOCIAL_ANALYTICS_ROUTE}
        element={
          <SuspendedRoute>
            <SocialAnalytics />
          </SuspendedRoute>
        }
      />
      <Route
        path={`${PREDICTIVE_ANALYTICS_ROUTE}/*`}
        element={
          <SuspendedRoute>
            <PredictiveAnalytics />
          </SuspendedRoute>
        }
      />
      <Route
        path={CAMPAIGN_MARGIN_ROUTE}
        element={
          <SuspendedRoute>
            <CampaignMargin />
          </SuspendedRoute>
        }
      />
      <Route
        path={APPLY_ANALYTICS_ROUTE}
        element={
          <SuspendedRoute>
            <ApplyAnalytics />
          </SuspendedRoute>
        }
      />
      <Route
        path={CAREER_SITE_ROUTE}
        element={
          <SuspendedRoute>
            <CareerAndJobSite />
          </SuspendedRoute>
        }
      />
      <Route
        path={CRM_ROUTE}
        element={
          <SuspendedRoute>
            <CRM />
          </SuspendedRoute>
        }
      />
      <Route
        path={OVERVIEW_ROUTE}
        element={
          <SuspendedRoute>
            <Overview />
          </SuspendedRoute>
        }
      />
      <Route
        path={JOB_SITE_ROUTE}
        element={
          <SuspendedRoute>
            <CareerAndJobSite />
          </SuspendedRoute>
        }
      />
      <Route
        path={CHATBOT_ANALYTICS_ROUTE}
        element={
          <SuspendedRoute>
            <ChatbotAnalytics />
          </SuspendedRoute>
        }
      />
      <Route path={CONVERSATIONAL_AI_FEEDBACK_ROUTE} element={<ConvAIFeedback />} />
      <Route
        path={HCA_ROUTE}
        element={
          <SuspendedRoute>
            <HCA />
          </SuspendedRoute>
        }
      />
      <Route
        path={`${PLATFORM_ANALYTICS_ROUTE}/*`}
        element={
          <SuspendedRoute>
            <PlatformAnalytics />
          </SuspendedRoute>
        }
      />
      <Route
        path={SOURCER_PERFORMANCE_ROUTE}
        element={
          <SuspendedRoute>
            <SourcerPerformance />
          </SuspendedRoute>
        }
      />
      <Route
        path={TEAM_PERFORMANCE_ROUTE}
        element={
          <SuspendedRoute>
            <TeamPerformance />
          </SuspendedRoute>
        }
      />
      <Route
        path={ERROR_ROUTE}
        element={
          <SuspendedRoute>
            <ErrorPage />
          </SuspendedRoute>
        }
      />
      <Route
        path={ROADMAP_ROUTE}
        element={
          <SuspendedRoute>
            <Roadmap
              roadmapFeatures={roadmapFeatures}
              roadmapIframeDetails={roadmapIframeDetails}
              setRoadmapIframeDetails={setRoadmapIframeDetails}
              setSeenRoadmapFeatures={setSeenRoadmapFeatures}
            />
          </SuspendedRoute>
        }
      />
      <Route
        path={`${REPORTS_ROUTE}/*`}
        element={
          <SuspendedRoute>
            <Reports />
          </SuspendedRoute>
        }
      />
      <Route
        path={`${PROGRAMMATIC_ROUTE}/*`}
        element={
          <SuspendedRoute>
            <Programmatic onCopilotOpen={onCopilotOpen} onCopilotQuery={onCopilotQuery} />
          </SuspendedRoute>
        }
      />
      <Route path="/" exact element={<Nav to={`${defaultRoute}?${searchParams.toString()}`} />} />
      <Route path="*" element={<Nav to={NOT_FOUND_ROUTE} />} />
    </Routes>
  );
};

export default RoutesPage;
