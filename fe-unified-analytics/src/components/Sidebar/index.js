import React, { useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom'

import { dashboard, report, dashboardActive, reportActive, users } from '../../assets/icons';
import { SidebarContainer } from './styles';

import NavButton from '../common/NavButton';

import { LOOKER_FILTER_KEYS } from '../../constants/AppConstants';
import { REPORTS_ROUTE } from '../../constants/AppRoutes';

const Sidebar = () => {
  const location = useLocation()
  let [searchParams] = useSearchParams()

  const queryParams = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId = "",
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currencyRate = "",
      [LOOKER_FILTER_KEYS.DATE]: date = "",
    } = params || {};
    if (agencyId || clientId || campaignId || jobGroupId || dashboardId || currencyRate || date) {
      return '?' + new URLSearchParams({ agencyId, clientId, campaignId, jobGroupId, dashboardId, currencyRate, date }).toString();
    }
    return "";
  }, [searchParams])

  return (
    <SidebarContainer>
      <Link to={{ pathname: "/", search: queryParams }}>
        <NavButton
          img={dashboard}
          activeImg={dashboardActive}
          active={!location.pathname.includes(REPORTS_ROUTE)}
          title="Analytics"
          onClick={() => { }}
        />
      </Link>
      <Link to={{ pathname: REPORTS_ROUTE, search: queryParams }}>
        <NavButton
          img={report}
          activeImg={reportActive}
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
