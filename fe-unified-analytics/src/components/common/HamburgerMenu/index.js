import React, { useCallback, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

import { REPORTS_ROUTE } from "../../../constants/AppRoutes";
import Icon from "../Icon";
import {
  HamburgerMenuContainer,
  RouteName,
  HamburgerMenuList,
  HamburgerMenuItem,
  DashboardItem,
  DashboardName,
  DisabledLink,
} from "./styles";

const HamburgerMenu = ({
  setIsHamburgerMenuOpen,
  dashboardList,
  updateDashboard,
}) => {
  let [searchParams] = useSearchParams();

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
      route: "/", // needs to be removed
      isActive: !window.location.pathname.includes("reports"), // needs to be removed later
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "auto",
      },
      // disabled: true, to be added later
      // dashboardList,
      linkStyle: {
        cursor: "pointer", // to be changed to auto
      },
    },
    {
      name: "Reports",
      route: REPORTS_ROUTE,
      iconName: window.location.pathname.includes("reports")
        ? "report-hamburger-active"
        : "report-hamburger-inactive",
      isActive: window.location.pathname.includes("reports"),
      iconStyle: {
        height: "19px",
        width: "19px",
        marginRight: "0.5rem",
        cursor: "pointer",
      },
    },
  ];

  const handleUpdateDashboard = (dashboard) => {
    if (dashboard.disabled) {
      return;
    }
    updateDashboard(dashboard.id);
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
            }) => (
              <HamburgerMenuItem isActive={isActive} isDisabled={disabled}>
                {disabled ? (
                  <DisabledLink>
                    <Icon name={iconName} style={iconStyle} />
                    <RouteName isActive={isActive} isDisabled={disabled}>
                      {name}
                    </RouteName>
                  </DisabledLink>
                ) : (
                  <Link
                    to={{ pathname: route, search: queryParams }}
                    style={{
                      ...linkStyle,
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                    }}
                    onClick={() => setIsHamburgerMenuOpen(false)}
                  >
                    <Icon name={iconName} style={iconStyle} />
                    <RouteName isActive={isActive} isDisabled={disabled}>
                      {name}
                    </RouteName>
                  </Link>
                )}
                {dashboardList &&
                  dashboardList.map((dashboardObj) => (
                    <Link
                      to={{
                        pathname: "/",
                        search: getUpdatedQueryParams(dashboardObj.id),
                      }}
                      style={{
                        ...linkStyle,
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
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
                    </Link>
                  ))}
              </HamburgerMenuItem>
            )
          )}
      </HamburgerMenuList>
    </HamburgerMenuContainer>
  );
};

export default HamburgerMenu;
