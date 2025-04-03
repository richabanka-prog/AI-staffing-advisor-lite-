import React, { useMemo } from 'react';
import { useShallow } from "zustand/react/shallow";

import { CustomDashboardsContainer } from './styles';

import EmbeddedDashboard from '../../components/EmbeddedDashboard';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns } from '../../api/careerSite';
import { buildPayload, getFiltersForDashboard } from '../CareerAndJobSite/helpers';
import { LOOKER_FILTER_KEYS } from '../../constants/AppConstants';

const EMPLOYER_BRANDING_ROI_DASHBOARD_ID = "ui_client_dashboard_pre_prod::employer_branding_roi";

const CustomDashboards = () => {
  const { models } = useGlobalDataStore(
    useShallow((state) => ({
      models: state.models,
    }))
  );

  const { globalFilters, embedUrl } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      embedUrl: state.embedUrl,
    }))
  );

  const shouldFetchCampaigns = globalFilters?.[LOOKER_FILTER_KEYS.DASHBOARD_ID] === EMPLOYER_BRANDING_ROI_DASHBOARD_ID;

  const { data: { data: campaigns = [] } = [], isLoading: isCampaignsLoading } =
    useFetchCampaigns(
      buildPayload(
        getFiltersForDashboard(globalFilters),
        "career_site_events.utm_campaign",
        models
      ),
      shouldFetchCampaigns
    );

  const combinedFilters = useMemo(() => {
    const defaultFilters = {
      ...globalFilters,
      theme: "custom_dashboard_theme"
    }
    if (!shouldFetchCampaigns) return defaultFilters;

    return {
      ...defaultFilters,
      ...(!!campaigns?.length && { campaigns: JSON.stringify(campaigns) })
    };
  }, [globalFilters, campaigns, shouldFetchCampaigns])

  return (
    <CustomDashboardsContainer>
      <EmbeddedDashboard
        embedURL={embedUrl}
        lookerFilter={combinedFilters}
        onDbLoad={() => { }}
      />
    </CustomDashboardsContainer>
  );
}

export default CustomDashboards;
