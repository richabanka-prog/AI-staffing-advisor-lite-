import React from 'react';
import { Link, useLocation } from 'react-router-dom'

import { dashboard, report, dashboardActive, reportActive, users } from '../../assets/icons';
import { SidebarContainer } from './styles';

import NavButton from '../common/NavButton';

const Sidebar = () => {
  const location = useLocation()

  return (
    <SidebarContainer>
      <Link to="/">
        <NavButton
          img={dashboard}
          activeImg={dashboardActive}
          active={location.pathname !== "/reports"}
          onClick={() => { }}
        />
      </Link>
      <Link to="/reports">
        <NavButton
          img={report}
          activeImg={reportActive}
          active={location.pathname === "/reports"}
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
