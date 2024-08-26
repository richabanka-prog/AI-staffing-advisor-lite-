import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useShallow } from 'zustand/react/shallow';

import {
  CareerSiteContainer,
  ContentContainer,
  EmptyContainer,
  FiltersContainer,
  HeaderContainer
} from "./styles"

import Subheader from '../../components/common/Subheader';
import EmbeddedDashboard from '../../components/EmbeddedDashboard';
import Loader from '../../components/common/Loader';
import Datepicker from '../../components/common/Datepicker';
import Upgrade from '../Upgrade';


import { CAREER_SITE_IDENTIFIERS, DATE_OPTIONS, LOOKER_FILTER_KEYS } from '../../constants/AppConstants';
import { formatDate } from '../../utils/dateHelpers';
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { buildPayload, getFiltersForDashboard } from './helpers';
import { useFetchCampaigns, useFetchSources } from '../../api/careerSite';
import { getSelectedEntityName, searchHierarchyAcrossProducts } from '../../utils/searchHelpers';

const CareerSite = ({
  localWidgetFilters,
  viewMode,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { hierarchy, models, products } = useGlobalDataStore(useShallow((state) => ({
    hierarchy: state.hierarchy,
    models: state.models,
    products: state.products
  })))

  const { globalFilters, embedUrl } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      embedUrl: state.embedUrl,
    }))
  );

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false)

  const {
    data: { data: campaigns = [] } = [],
    isLoading: isCampaignsLoading
  } = useFetchCampaigns(buildPayload(getFiltersForDashboard(localWidgetFilters), "career_site_events.utm_campaign", models))

  const {
    data: { data: sources = [] } = [],
    isLoading: isSourcesLoading
  } = useFetchSources(buildPayload(getFiltersForDashboard(localWidgetFilters), "career_site_events.utm_source", models))

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
      ...(!!campaigns?.length && { campaigns: JSON.stringify(campaigns) }),
      ...(!!sources?.length && { sources: JSON.stringify(sources) }),
    }
    return combined
  }, [localWidgetFilters, campaigns, sources])


  const onDateChange = (date, option) => {
    let toEndDate = date;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn: 1 })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn: 1 })
          : endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date,
      dateProjectedSpend: toEndDate,
    });
  };

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [LOOKER_FILTER_KEYS.DATE]: date,
      } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  useEffect(() => {
    Mixpanel.trackEvent("Career Site Analytics Opened", {});
  }, []);

  const isLoading = !products?.length || !hierarchy;

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === CAREER_SITE_IDENTIFIERS.productKey) ||
    !hierarchy?.[CAREER_SITE_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...CAREER_SITE_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <CareerSiteContainer>
      <HeaderContainer>
        <Subheader
          title="Career site"
          entity={getSelectedEntityName(hierarchy, globalFilters, CAREER_SITE_IDENTIFIERS).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, CAREER_SITE_IDENTIFIERS).type}
          viewMode={viewMode}
        />
        <FiltersContainer>
          <Datepicker
            selected={selectedDate}
            disabled={isDbLoading}
            onChange={onDateChange}
            className="Datepicker__mobile"
          />
        </FiltersContainer>
      </HeaderContainer>
      <ContentContainer>
        {
          (!!embedUrl && !isLoading && !isLocked) && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
              onDbLoad={toggleDbLoading}
            />
          )
        }
        {
          (isLoading || isCampaignsLoading || isSourcesLoading) && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </CareerSiteContainer >
  );
}

export default CareerSite;
