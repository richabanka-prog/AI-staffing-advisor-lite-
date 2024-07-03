import React, { useCallback, useMemo } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  LOCAL_STORAGE_KEY,
  LOOKER_FILTER_KEYS,
  PROGRAMMATIC_IDENTIFIERS,
} from "../../../constants/AppConstants";

import {
  MARKET_INSIGHTS_ROUTE,
  REPORTS_ROUTE,
} from "../../../constants/AppRoutes";
import Icon from "../Icon";
import {
  HamburgerMenuContainer,
  RouteName,
  HamburgerMenuList,
  HamburgerMenuItem,
  DashboardItem,
  DashboardName,
  CustomLink,
} from "./styles";

import { getItemFromLocalStorage } from "../../../helpers/commonHelper";
import { useGlobalDataStore } from "../../../stores/global";

const HamburgerMenu = ({
  setIsHamburgerMenuOpen,
  dashboardList,
  updateDashboard,
}) => {
  let [searchParams] = useSearchParams();
  const location = useLocation();

  const { dashboards, showMarketInsights, setEmbedUrl } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
      showMarketInsights: state.showMarketInsights,
      setEmbedUrl: state.setEmbedUrl,
    }))
  );

  const marketInsightsDashboardId = dashboards?.marketInsights?.id || ""

  const queryParams = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    return "?" + new URLSearchParams(params).toString();
  }, [searchParams]);

  const getUpdatedQueryParams = useCallback(
    (dashboardId) => {
      const params = Object.fromEntries([...searchParams]);
      return (
        "?" +
        new URLSearchParams({
          ...params,
          [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId,
        }).toString()
      );
    },
    [searchParams],
    []
  );

  const routesList = [
    {
      name: "Analytics",
      iconName: "bar-chart-hamburger-inactive",
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "auto",
      },
      disabled: true,
      dashboardList,
      linkStyle: {
        cursor: "auto",
      },
    },
    {
      name: "Reports",
      route: REPORTS_ROUTE,
      iconName: window.location.pathname.includes("reports")
        ? "report-hamburger-active"
        : "report-hamburger-inactive",
      isActive: window.location.pathname.includes("reports"),
      isLink: true,
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "pointer",
      },
    },
    ...(!!showMarketInsights ? ([
      {
        name: "Market Insights",
        route: MARKET_INSIGHTS_ROUTE,
        iconName: window.location.pathname.includes("market-insights")
          ? "market-insights-hamburger-active"
          : "market-insights-hamburger-inactive",
        isActive: window.location.pathname.includes("market-insights"),
        iconStyle: {
          height: "19px",
          width: "19px",
          marginRight: "0.5rem",
          cursor: "pointer",
        },
        isLink: false,
        dashboardId: marketInsightsDashboardId,
      },
    ]) : [])
  ];

  const handleUpdateDashboard = (dashboard, route = PROGRAMMATIC_IDENTIFIERS.route) => {
    if (dashboard.disabled) {
      return;
    }

    if (location.pathname !== route) {
      setEmbedUrl("")
    }
    updateDashboard(dashboard.id, route);
    setIsHamburgerMenuOpen(false);
  };

  return (
    <HamburgerMenuContainer>
      <HamburgerMenuList>
        {routesList &&
          routesList.map(
            ({
              name,
              route,
              isActive = false,
              iconName,
              iconStyle,
              dashboardList,
              disabled,
              linkStyle,
              isLink = false,
              dashboardId = "",
            }) => (
              <HamburgerMenuItem isActive={isActive} isDisabled={disabled}>
                {disabled ? (
                  <CustomLink>
                    <Icon name={iconName} style={iconStyle} />
                    <RouteName isActive={isActive} isDisabled={disabled}>
                      {name}
                    </RouteName>
                  </CustomLink>
                ) : isLink ? (
                  // <Link
                  //   to={{ pathname: route, search: queryParams }}
                  //   style={{
                  //     ...linkStyle,
                  //     textDecoration: "none",
                  //     display: "flex",
                  //     alignItems: "center",
                  //   }}
                  //   onClick={() => setIsHamburgerMenuOpen(false)}
                  // >
                  <CustomLink onClick={() => handleUpdateDashboard({ id: dashboardId, disabled }, route)}>
                    <Icon name={iconName} style={iconStyle} />
                    <RouteName isActive={isActive} isDisabled={disabled}>
                      {name}
                    </RouteName>
                  </CustomLink>
                  // </Link>
                ) : (
                  <CustomLink
                    onClick={() => handleUpdateDashboard({ id: dashboardId, disabled }, route)}
                  >
                    <Icon name={iconName} style={iconStyle} />
                    <RouteName isActive={isActive}>{name}</RouteName>
                  </CustomLink>
                )}
                {dashboardList &&
                  dashboardList.map((dashboardObj) => (
                    // <Link
                    //   to={{
                    //     pathname: "/",
                    //     search: getUpdatedQueryParams(dashboardObj.id),
                    //   }}
                    //   style={{
                    //     ...linkStyle,
                    //     textDecoration: "none",
                    //     display: "flex",
                    //     alignItems: "center",
                    //   }}
                    // >
                    <DashboardItem
                      isActive={dashboardObj.isActive}
                      onClick={() => handleUpdateDashboard(dashboardObj)}
                    >
                      <Icon
                        name={dashboardObj.iconName}
                        style={dashboardObj.iconStyle}
                      />
                      <DashboardName isActive={dashboardObj.isActive}>
                        {dashboardObj.name}
                      </DashboardName>
                    </DashboardItem>
                    // </Link>
                  ))}
              </HamburgerMenuItem>
            )
          )}
      </HamburgerMenuList>
    </HamburgerMenuContainer>
  );
};

export default HamburgerMenu;
