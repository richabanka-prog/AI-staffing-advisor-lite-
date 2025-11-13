import React, { useMemo, useState } from 'react';
import { useShallow } from "zustand/react/shallow";
import { useParams } from 'react-router-dom';

import { CustomDashboardsContainer, EmptyContainer } from './styles';

import EmbeddedDashboard from '../../components/EmbeddedDashboard';
import Loader from '../../components/common/Loader';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns } from '../../api/careerSite';
import { buildPayload, getFiltersForDashboard } from '../CareerAndJobSite/helpers';
import { PROGRAMMATIC_IDENTIFIERS } from '../../constants/AppConstants';
import { useFetchEmbeddedUrl } from '../../api/common';
import { buildEmbedUrlParams } from './helpers';

const EMPLOYER_BRANDING_ROI_DASHBOARD_ID = "employer_branding_roi";

const CustomDashboards = () => {
  const { dashboardId } = useParams();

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

  const {
    data: { data: { embedUrl } = {} } = {},
    isLoading: isEmbedUrlLoading,
  } = useFetchEmbeddedUrl(
    PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey,
    buildEmbedUrlParams({ filters: globalFilters, dashboardId }),
    !!globalFilters && !!dashboardId
  );

  const shouldFetchCampaigns = dashboardId?.includes(EMPLOYER_BRANDING_ROI_DASHBOARD_ID);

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
      {
        isEmbedUrlLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )
      }
      {
        !isEmbedUrlLoading && (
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
        )
      }
    </CustomDashboardsContainer>
  );
}

export default CustomDashboards;
