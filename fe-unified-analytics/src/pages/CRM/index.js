import React, { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { CRMContainer, EmptyContainer } from "./styles";

import Subheader from "../../components/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Mixpanel from "../../services/MixPanel";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import Loader from "../../components/common/Loader";

const CRM = ({ viewMode, isDbLoading = false, localWidgetFilters }) => {
  const { embedUrl } = useGlobalDataStore(
    useShallow((state) => ({
      embedUrl: state.embedUrl,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  useEffect(() => {
    Mixpanel.trackEvent("CRM Analytics Opened", {});
  }, []);

  return (
    <CRMContainer>
      <Subheader
        selectedDate={null}
        viewMode={viewMode}
        onDateChange={() => {}}
        datePickerDisabled={isDbLoading}
      />
      {!!embedUrl && (
        <EmbeddedDashboard
          embedURL={embedUrl}
          lookerFilter={globalFilters}
          localWidgetFilters={localWidgetFilters}
        />
      )}
      {!embedUrl && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )}
    </CRMContainer>
  );
};

export default CRM;
