import React, { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { CRMContainer } from "./styles";

import Subheader from "../../components/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Mixpanel from '../../services/MixPanel';

import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';

const CRM = ({
  viewMode,
  isDbLoading = false,
  localWidgetFilters
}) => {
  const { embedUrl } = useGlobalDataStore(useShallow((state) => ({
    embedUrl: state.embedUrl,
  })))

  const { globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
  })))

  useEffect(() => {
    Mixpanel.trackEvent("CRM Analytics Opened", {});
  }, []);

  return (
    <CRMContainer>
      <Subheader
        selectedDate={null}
        viewMode={viewMode}
        onDateChange={() => { }}
        datePickerDisabled={isDbLoading}
      />
      {!!embedUrl && (
        <EmbeddedDashboard
          embedUrl={embedUrl}
          lookerFilter={globalFilters}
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
