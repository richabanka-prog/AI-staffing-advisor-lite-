import React, { useMemo } from 'react';
import { useShallow } from "zustand/react/shallow";

import { CustomDashboardsContainer } from './styles';

import EmbeddedDashboard from '../../components/EmbeddedDashboard';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns } from '../../api/careerSite';
import { buildPayload, getFiltersForDashboard } from '../CareerAndJobSite/helpers';
import { LOOKER_FILTER_KEYS } from '../../constants/AppConstants';

const EMPLOYER_BRANDING_ROI_DASHBOARD_ID = "employer_branding_roi";

const CustomDashboards = () => {
  const { metadata } = useGlobalDataStore(
    useShallow((state) => ({
      metadata: state.metadata,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [embedUrl, setEmbedUrl] = useState("");

  const shouldFetchCampaigns = globalFilters?.[LOOKER_FILTER_KEYS.DASHBOARD_ID]?.includes(EMPLOYER_BRANDING_ROI_DASHBOARD_ID);

  const { data: { data: campaigns = [] } = [], status: campaignStatus } =
    useFetchCampaigns(
      buildPayload(
        getFiltersForDashboard(globalFilters),
        "career_site_events.utm_campaign",
        metadata?.models
      ),
      shouldFetchCampaigns
    );

  const combinedFilters = useMemo(() => {
    const defaultFilters = {
      ...globalFilters,
      theme: "custom_dashboard_theme"
    }
    if (!shouldFetchCampaigns) return defaultFilters;

    if (campaignStatus !== "success") return null;

    return {
      ...defaultFilters,
      ...(!!campaigns?.length && { campaigns: JSON.stringify(campaigns) })
    };
  }, [globalFilters, campaigns, shouldFetchCampaigns, campaignStatus])

  return (
    <CustomDashboardsContainer>
      {/* {
        shouldFetchCampaigns === false ? (
          <EmbeddedDashboard
            embedURL={embedUrl}
            lookerFilter={combinedFilters}
            onDbLoad={() => { }}
          />
        ) : !!combinedFilters ? (
          <EmbeddedDashboard
            embedURL={embedUrl}
            lookerFilter={combinedFilters}
            localWidgetFilters={combinedFilters}
            onDbLoad={() => { }}
          />
        ) : null
      } */}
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
