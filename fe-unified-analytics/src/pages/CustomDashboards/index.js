import React from 'react';
import { useShallow } from "zustand/react/shallow";

import { CustomDashboardsContainer } from './styles';

import EmbeddedDashboard from '../../components/EmbeddedDashboard';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const CustomDashboards = () => {
  const {
    embedUrl,
  } = useGlobalDataStore(useShallow((state) => ({
    embedUrl: state.embedUrl,
  })))

  const {
    globalFilters
  } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
  })))

  return (
    <CustomDashboardsContainer>
      <EmbeddedDashboard
        embedURL={embedUrl}
        lookerFilter={{
          ...globalFilters,
          theme: "custom_dashboard_theme"
        }}
        onDbLoad={() => { }}
      />
    </CustomDashboardsContainer>
  );
}

export default CustomDashboards;
