import React, { useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom'

// import { dashboard, report, dashboardActive, reportActive, users } from '../../assets/icons';
import { SidebarContainer } from './styles';

import NavButton from '../common/NavButton';

import { REPORTS_ROUTE } from '../../constants/AppRoutes';

const Sidebar = () => {
  const location = useLocation()
  let [searchParams] = useSearchParams()

  const queryParams = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    return '?' + new URLSearchParams(params).toString();
  }, [searchParams])

  return (
    <SidebarContainer>
      <Link to={{ pathname: "/", search: queryParams }}>
        <NavButton
          img="dashboard"
          activeImg="dashboard-active"
          active={!location.pathname.includes(REPORTS_ROUTE)}
          title="Analytics"
          onClick={() => { }}
        />
      </Link>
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
          <img src={users} alt="users" />
      </NavButton> */}
    </SidebarContainer>
  );
}

export default Sidebar;
