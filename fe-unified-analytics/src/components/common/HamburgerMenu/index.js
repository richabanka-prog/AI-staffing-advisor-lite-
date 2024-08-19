import React, { useCallback, useMemo } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  LOCAL_STORAGE_KEY,
  LOOKER_FILTER_KEYS,
  MARKET_INSIGHTS_IDENTIFIERS,
  PROGRAMMATIC_IDENTIFIERS,
  UNIFIED_VIEW_IDENTIFIERS,
} from "../../../constants/AppConstants";

import {
  CAREER_SITE_ROUTE,
  CRM_ROUTE,
  MARKET_INSIGHTS_ROUTE,
  REPORTS_ROUTE,
  UNIFIED_VIEW_ROUTE,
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
      name: "Overview",
      route: UNIFIED_VIEW_ROUTE,
      iconName: window.location.pathname.includes(UNIFIED_VIEW_ROUTE)
        ? `${UNIFIED_VIEW_IDENTIFIERS.icon}-active`
        : UNIFIED_VIEW_IDENTIFIERS.icon,
      isActive: window.location.pathname.includes(UNIFIED_VIEW_ROUTE),
      isLink: false,
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "pointer",
      },
      dashboardId: dashboards?.[UNIFIED_VIEW_IDENTIFIERS.dashboardMapIdentifierKey].id || "",
    },
    {
      name: "Career site",
      route: CAREER_SITE_ROUTE,
      iconName: window.location.pathname.includes(CAREER_SITE_ROUTE)
        ? `${CAREER_SITE_IDENTIFIERS.icon}-active`
        : CAREER_SITE_IDENTIFIERS.icon,
      isActive: window.location.pathname.includes(CAREER_SITE_ROUTE),
      isLink: false,
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "pointer",
      },
      dashboardId: dashboards?.[CAREER_SITE_IDENTIFIERS.dashboardMapIdentifierKey].id || "",
    },
    {
      name: "CRM",
      route: CRM_ROUTE,
      iconName: window.location.pathname.includes(CRM_ROUTE)
        ? `${CRM_IDENTIFIERS.icon}-active`
        : CRM_IDENTIFIERS.icon,
      isActive: window.location.pathname.includes(CRM_ROUTE),
      isLink: false,
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "pointer",
      },
      dashboardId: dashboards?.[CRM_IDENTIFIERS.dashboardMapIdentifierKey].id || "",
    },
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
        dashboardId: dashboards ? [MARKET_INSIGHTS_IDENTIFIERS.dashboardMapIdentifierKey].id : "",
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
