import React, { useEffect } from 'react';

import { CRMContainer } from "./styles";

import Subheader from "../../components/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Mixpanel from '../../services/MixPanel';

const CRM = ({
  username,
  hierarchyData,
  viewMode,
  views,
  dashboards,
  embedURL,
  lookerFilter,
  isDbLoading = false,
  localWidgetFilters
}) => {

  useEffect(() => {
    Mixpanel.trackEvent("CRM Analytics Opened", {});
  }, []);

  return (
    <CRMContainer>
      <Subheader
        name={username}
        selectedDate={null}
        hierarchyData={hierarchyData}
        dashboards={dashboards}
        viewMode={viewMode}
        views={views}
        onDateChange={() => { }}
        datePickerDisabled={isDbLoading}
        showSaveFilters={true}
        showScheduleReport={true}
      />
      {!!embedURL && (
        <EmbeddedDashboard
          dashboardId={dashboards?.crm?.id}
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          localWidgetFilters={localWidgetFilters}
        />
      )}
      {/* {(isCategoriesListLoading || isLocationsListLoading || !embedURL) && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )} */}

    </CRMContainer>
  );
};

export default CRM;
