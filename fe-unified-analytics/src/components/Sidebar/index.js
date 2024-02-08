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
      <LinkContainer>
        <Link to={{ pathname: "/", search: queryParams }}>
          <NavButton
            img="dashboard"
            activeImg="dashboard-active"
            active={!location.pathname.includes(REPORTS_ROUTE)}
            title="Analytics"
            onClick={() => { }}
          />
        </Link>
        <Icon
          name={"three-dots"}
          onClick={handleToggle}
          style={{
            position: "absolute",
            right: "-30%",
            top: "1.3rem",
            transform: "translate(-50%, -50%)",
            display: 'none'
          }}
          alt="nav"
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
                <DashboardName selected={true}>
                  {dashboardObj.name}
                </DashboardName>
              </DashboardDiv>
            ))}
          </DropdownDiv>
        )}
      </LinkContainer>
      <Link to={{ pathname: REPORTS_ROUTE, search: queryParams }}>
        <NavButton
          img="report"
          activeImg="report-active"
          title="Reports"
          active={location.pathname.includes(REPORTS_ROUTE)}
          onClick={() => { }}
        />
      </Link>
      {/* <NavButton>
          <Icon name="users" alt="users" />
      </NavButton> */}
    </SidebarContainer>
  );
};

export default Sidebar;
