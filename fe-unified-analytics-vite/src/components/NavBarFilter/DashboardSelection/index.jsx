
import React, { useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  DashboardSelectionContainer,
  Button,
  OptionsContainer,
  Option
} from "./styles";

import Icon from '../../common/Icon';

import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import { DASHBOARD_SELECTION_OPTIONS } from '../helper';
import useOnClickOutside from '../../../utils/useOnClickOutside';
import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import { CAREER_SITE_ROUTE } from '../../../constants/AppRoutes';

const DashboardSelection = ({
  selected
}) => {
  const { dashboards } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
  })))

  const {
    globalFilters
  } = useGlobalFiltersStore()

  let [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();
  const [isDropdownOpen, toggleDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const handleDashboardSelect = (opt) => {
    console.log({ opt })
    const { route, dashboardKey } = DASHBOARD_MAP[opt.key]
    const dashboardId = dashboards?.[dashboardKey]?.id
    console.log({ route, dashboardId })
    // if (!!route && !!dashboardId) {
    const params = {
      ...Object.fromEntries([...searchParams]),
      // [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId
    }
    console.log({ params })
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: CAREER_SITE_ROUTE,
      search: urlSearchParams,
    });
    // }
    toggleDropdown(false)
  }

  useOnClickOutside(dropdownRef, () => {
    toggleDropdown(false)
  });

  return (
    <DashboardSelectionContainer>
      <Button
        active={isDropdownOpen}
        onClick={() => {
          toggleDropdown(!isDropdownOpen)
        }}
      // style={dropdownButtonStyle}
      >
        Career site
        <Icon name="arrow-down-solid" alt="arrow" />
      </Button>
      {
        isDropdownOpen && (
          <OptionsContainer ref={dropdownRef}>
            {
              DASHBOARD_SELECTION_OPTIONS.map((option) => (
                <Option
                  key={JSON.stringify(option)}
                  // style={customOptionStyle}
                  onClick={() => handleDashboardSelect(option)}
                >
                  {option?.name || ""}
                </Option>
              ))
            }
          </OptionsContainer>
        )
      }
    </DashboardSelectionContainer>
  );
}

export default DashboardSelection;
