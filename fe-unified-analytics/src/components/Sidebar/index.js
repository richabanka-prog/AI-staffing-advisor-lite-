import React, { useMemo, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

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

import useOnClickOutside from "../../utils/useOnClickOutside";

import { REPORTS_ROUTE } from "../../constants/AppRoutes";
import { Icon } from "../common";

const Sidebar = ({ dashboardList, updateDashboard }) => {
  const location = useLocation();
  let [searchParams] = useSearchParams();

  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const queryParams = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    return "?" + new URLSearchParams(params).toString();
  }, [searchParams]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  useOnClickOutside(wrapperRef, handleClose);

  const handleDashboardUpdate = (dashboardId) => {
    updateDashboard(dashboardId);
    handleClose();
  };

  return (
    <SidebarContainer>
      {dashboardList?.length > 1 ? (
        <LinkContainer>
          <NavButton
            img="dashboard"
            activeImg="dashboard-active"
            onClick={handleToggle}
            active={!location.pathname.includes(REPORTS_ROUTE)}
            title="Analytics"
          />
          <Icon
            name="three-dots"
            onClick={handleToggle}
            style={{ position: "absolute", top: "37%", right: "-0.5rem" }}
          />
          {isOpen && (
            <DropdownDiv ref={wrapperRef}>
              <DropdownTitle>Dashboard</DropdownTitle>
              <Separator />
              {dashboardList.map((dashboardObj) => (
                <DashboardDiv
                  selected={dashboardObj.isActive}
                  onClick={() => handleDashboardUpdate(dashboardObj?.id)}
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
        <Link to={{ pathname: "/", search: queryParams }}>
          <NavButton
            img="dashboard"
            activeImg="dashboard-active"
            active={!location.pathname.includes(REPORTS_ROUTE)}
            title="Analytics"
            onClick={() => {}}
          />
        </Link>
      )}
      <Link to={{ pathname: REPORTS_ROUTE, search: queryParams }}>
        <NavButton
          img="report"
          activeImg="report-active"
          title="Reports"
          active={location.pathname.includes(REPORTS_ROUTE)}
          onClick={() => {}}
        />
      </Link>
    </SidebarContainer>
  );
};

export default Sidebar;
