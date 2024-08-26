import React, { useMemo, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  SidebarContainer,
  LinkContainer,
  DropdownDiv,
  DropdownTitle,
  Separator,
  DashboardDiv,
  DashboardName,
} from "./styles";

import NavButton from "../common/NavButton";
import Icon from "../common/Icon";

import {
  CRM_ROUTE,
  MARKET_INSIGHTS_ROUTE,
  MARKET_INSIGHTS_ROUTE_IDENTIFIER,
  REPORTS_ROUTE,
} from "../../constants/AppRoutes";
import {
  LOOKER_FILTER_KEYS,
  PROGRAMMATIC_IDENTIFIERS,
} from "../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const Sidebar = ({ dashboardList, updateDashboard }) => {
  const location = useLocation();
  let [searchParams] = useSearchParams();

  const { showMarketInsights, dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      showMarketInsights: state.showMarketInsights,
      dashboards: state.dashboards,
    }))
  );

  const { setEmbedUrl } = useGlobalFiltersStore(
    useShallow((state) => ({
      setEmbedUrl: state.setEmbedUrl,
    }))
  );

  const [isHovered, setIsHovered] = useState(false);
  const wrapperRef = useRef(null);

  const queryParams = useMemo(() => {
    const { filterId, ...params } = Object.fromEntries([...searchParams]);
    return "?" + new URLSearchParams(params).toString();
  }, [searchParams]);

  const queryParamsWithoutDashboardId = useMemo(() => {
    searchParams.delete(LOOKER_FILTER_KEYS.DASHBOARD_ID);
    searchParams.delete(LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD);
    const { filterId, ...params } = Object.fromEntries([...searchParams]);
    return "?" + new URLSearchParams(params).toString();
  }, [searchParams]);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleDashboardUpdate = (dashboardId, route = "/") => {
    updateDashboard(dashboardId, route);
    handleMouseLeave();
  };

  return (
    <SidebarContainer>
      {dashboardList?.length > 1 ? (
        <LinkContainer
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <NavButton
            img="dashboard"
            activeImg="dashboard-active"
            active={
              !location.pathname.includes(REPORTS_ROUTE) &&
              !location.pathname.includes(MARKET_INSIGHTS_ROUTE) &&
              !location.pathname.includes(CRM_ROUTE)
            }
            title="Dashboard"
          />
          <Icon
            name="three-dots"
            style={{ position: "absolute", top: "52%", right: "13%" }}
          />
          {isHovered && (
            <DropdownDiv ref={wrapperRef}>
              <DropdownTitle>Dashboard</DropdownTitle>
              <Separator />
              {dashboardList.map((dashboardObj) => (
                <DashboardDiv
                  selected={dashboardObj.isActive}
                  onClick={() => {
                    if (location.pathname !== PROGRAMMATIC_IDENTIFIERS.route) {
                      setEmbedUrl("")
                    }
                    handleDashboardUpdate(dashboardObj?.id, PROGRAMMATIC_IDENTIFIERS.route)
                  }}
                >
                  <Icon
                    name={
                      dashboardObj.iconName
                        ? dashboardObj.iconName
                        : "custom-dashboard"
                    }
                  />
                  <DashboardName selected={dashboardObj.isActive}>
                    {dashboardObj.name}
                  </DashboardName>
                </DashboardDiv>
              ))}
            </DropdownDiv>
          )}
        </LinkContainer>
      ) : (
        <Link
          to={{ pathname: "/", search: queryParamsWithoutDashboardId }}
          style={{
            paddingLeft: "0.8rem",
            paddingRight: "0.8rem",
            paddingTop: "0.8rem",
          }}
        >
          <NavButton
            img="dashboard"
            activeImg="dashboard-active"
            active={
              !location.pathname.includes(REPORTS_ROUTE) &&
              !location.pathname.includes(MARKET_INSIGHTS_ROUTE) &&
              !location.pathname.includes(CRM_ROUTE)
            }
            title="Analytics"
            onClick={() => {
              console.log("Setting embed url to empty")
              setEmbedUrl("")
            }}
          />
        </Link>
      )}
      <Link
        to={{ pathname: REPORTS_ROUTE, search: queryParams }}
        style={{ paddingLeft: "0.8rem", paddingRight: "0.8rem" }}
      >
        <NavButton
          img="report"
          activeImg="report-active-v1"
          title="Reports"
          active={location.pathname.includes(REPORTS_ROUTE)}
          onClick={() => { }}
        />
      </Link>
      {!!showMarketInsights &&
        <NavButton
          style={{
            marginLeft: "0.8rem",
            marginRight: "0.8rem",
            cursor: "pointer",
          }}
          img="market-insights-inactive"
          activeImg="market-insights-active"
          title="Market insights"
          className="marketing-insights"
          active={location.pathname.includes(
            MARKET_INSIGHTS_ROUTE_IDENTIFIER
          )}
          onClick={() => {
            setEmbedUrl("")
            handleDashboardUpdate(
              dashboards?.marketInsights?.id,
              MARKET_INSIGHTS_ROUTE
            )
          }}
        />
      }
    </SidebarContainer>
  );
};

export default Sidebar;
