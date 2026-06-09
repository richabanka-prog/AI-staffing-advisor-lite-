import React from "react";
import { useShallow } from "zustand/react/shallow";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import Option from "../../../components/common/Sidebar/Section/Option";
import { Box } from "@mui/material";
import {
  PREDICTIVE_ANALYTICS_ROUTE,
  PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_PROGRAMMATIC_INTELLIGENCE_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_DEMAND_FORECASTING_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_SCENARIO_PLANNER_ROUTE_IDENTIFIER,
} from "../../../constants/AppRoutes";
import { useGlobalFiltersStore } from "../../../stores/global";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";
import { stripLocalFilterParams } from "../pages/Overview/redirectHelpers";

const DEMO_CLIENT_ID = "8ee2d026-5a01-4b28-b9c4-bdcedf306918";

const SIDEBAR_TABS = [
  {
    text: "Overview",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER}`,
    icon: "overview",
    hoverIcon: "overview-active",
  },
  {
    text: "Analytics",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER}`,
    icon: "predictive-analytics",
    hoverIcon: "predictive-analytics-active",
  },
  {
    text: "Insights",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER}`,
    icon: "market-insights",
    hoverIcon: "market-insights-active",
  },
];

const DEMO_SIDEBAR_TABS = [
  {
    text: "Programmatic IQ",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_PROGRAMMATIC_INTELLIGENCE_ROUTE_IDENTIFIER}`,
    icon: "programmatic",
    hoverIcon: "programmatic-active",
  },
  {
    text: "Demand Forecasting",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_DEMAND_FORECASTING_ROUTE_IDENTIFIER}`,
    icon: "trend-up-blue",
    hoverIcon: "trend-up-blue",
  },
  {
    text: "Scenario Planner",
    route: `${PREDICTIVE_ANALYTICS_ROUTE}/${PREDICTIVE_ANALYTICS_SCENARIO_PLANNER_ROUTE_IDENTIFIER}`,
    icon: "lightbulb",
    hoverIcon: "lightbulb",
  },
];

const SidePAOption = ({ isExpanded }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const isDemoClient = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] === DEMO_CLIENT_ID;
  const visibleTabs = isDemoClient ? [...SIDEBAR_TABS, ...DEMO_SIDEBAR_TABS] : SIDEBAR_TABS;

  const handleOptionClick = (route) => {
    // Strip ALL analytics local-filter params (+ highlight/wfpTableTab) so a tab switch never
    // carries another tab's local filters across routes. Then also drop the insights-only
    // focus_area/tag unless we're heading to the insights tab (preserves existing behavior).
    const params = stripLocalFilterParams(searchParams);
    if (!route.includes("insights-recommendations")) {
      params.delete("focus_area");
      params.delete("tag");
    }
    const search = params.toString();
    navigate({
      pathname: route,
      search: search ? `?${search}` : "",
    });
  };

  return (
    <Box
      className="sidePAOptionContainer"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        zIndex: 1000,
        "& p": {
          fontFamily: "San Francisco !important",
          fontWeight: "500 !important",
          lineHeight: "1.42 !important",
          fontSize: "14px !important",
        },
      }}
    >
      <Box
        className="sidePAOptionContainerInner"
        sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
      >
        {visibleTabs.map((tab) => (
          <Option
            key={tab.text}
            icon={tab.icon}
            hoverIcon={tab.hoverIcon}
            text={tab.text}
            active={location.pathname.includes(tab.route)}
            isExpanded={isExpanded}
            onClick={() => handleOptionClick(tab.route)}
          />
        ))}
      </Box>
      <Box
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: "8px",
          "& img": {
            height: "20px",
            width: "24px",
          },
        }}
      >
        <Option
          icon="ua"
          hoverIcon="programmatic-active"
          text="UA Dashboard"
          isExpanded={isExpanded}
          onClick={() => handleOptionClick("/")}
        />
      </Box>
    </Box>
  );
};

export default SidePAOption;
