import React, { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { REPORTS_ROUTE } from "../../../constants/AppRoutes";
import {
  HamburgerMenuContainer,
  RouteName,
  HamburgerMenuList,
  HamburgerMenuItem,
} from "./styles";

const HamburgerMenu = ({ setIsHamburgerMenuOpen }) => {
  let [searchParams] = useSearchParams();

  const queryParams = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    return "?" + new URLSearchParams(params).toString();
  }, [searchParams]);

  const routesList = [
    {
      name: "Analytics",
      route: "/",
      isActive: !window.location.pathname.includes("reports"),
    },
    {
      name: "Reports",
      route: REPORTS_ROUTE,
      isActive: window.location.pathname.includes("reports"),
    },
  ];

  return (
    <HamburgerMenuContainer>
      <HamburgerMenuList>
        {routesList &&
          routesList.map(({ name, route, isActive }) => (
            <HamburgerMenuItem isActive={isActive}>
              <Link
                to={{ pathname: route, search: queryParams }}
                style={{ textDecoration: "none" }}
                onClick={() => setIsHamburgerMenuOpen(false)}
              >
                <RouteName isActive={isActive}>{name}</RouteName>
              </Link>
            </HamburgerMenuItem>
          ))}
      </HamburgerMenuList>
    </HamburgerMenuContainer>
  );
};

export default HamburgerMenu;
