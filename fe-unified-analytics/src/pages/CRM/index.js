import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { CRMContainer, EmptyContainer } from "./styles";

import Subheader from "../../components/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Loader from "../../components/common/Loader";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns, useFetchLocations } from "../../api/crm";
import {
  buildCampaignListPayload,
  buildCountryListPayload,
  getFiltersForDashboard,
} from "./apiHelpers";

const CRM = ({ viewMode, localWidgetFilters }) => {
  const [isDbLoading, toggleDbLoad] = useState(false);

  const { data: { data: campaigns } = [], isLoading: isCampaignsLoading } =
    useFetchCampaigns(
      buildCampaignListPayload(getFiltersForDashboard(localWidgetFilters))
    );

  const { data: { data: locations } = [], isLoading: isLocationsLoading } =
    useFetchLocations(
      buildCountryListPayload(getFiltersForDashboard(localWidgetFilters))
    );

  const combinedFilters = useMemo(() => {
    return {
      ...localWidgetFilters,
      ...(!!campaigns?.length && {
        campaigns: JSON.stringify(campaigns),
      }),
      ...(!!locations?.length && {
        locations: JSON.stringify(locations),
      }),
    };
  }, [localWidgetFilters, campaigns, locations]);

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
          localWidgetFilters={combinedFilters}
          onDbLoad={toggleDbLoad}
        />
      )}
      {(!embedUrl || isCampaignsLoading || isLocationsLoading) && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )}
    </CRMContainer>
  );
};

export default CRM;
