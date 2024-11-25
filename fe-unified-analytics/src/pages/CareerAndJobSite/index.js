import React, { useEffect, useMemo, useState } from "react";
import {
  endOfMonth,
  endOfWeek,
  parse,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { useLocation, useSearchParams } from "react-router-dom";
import { css } from "styled-components";
import { useShallow } from "zustand/react/shallow";

import {
  CareerAndJobSiteContainer,
  ContentContainer,
  EmptyContainer,
  FiltersContainer,
  HeaderContainer,
  TabContainer,
} from "./styles";

import Datepicker from "../../components/common/Datepicker";
import Loader from "../../components/common/Loader";
import Tab from "../../components/common/RouterTab";
import Subheader from "../../components/common/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Upgrade from "../Upgrade";

import {
  CAREER_SITE_IDENTIFIERS,
  DATE_OPTIONS,
  JOB_SITE_IDENTIFIERS,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import Mixpanel from "../../services/MixPanel";
import { formatDate } from "../../utils/dateHelpers";

import { CAREER_SITE_ROUTE, JOB_SITE_ROUTE } from "../../constants/AppRoutes";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import {
  getSelectedEntityName,
  searchHierarchyAcrossProducts,
} from "../../utils/searchHelpers";
import { buildPayload, getFiltersForDashboard, isProductLocked } from "./helpers";
import { useFetchCampaigns, useFetchSources } from "../../api/careerSite";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";

export const TAB_OPTIONS = [
  {
    title: "Career site",
    redirect: CAREER_SITE_IDENTIFIERS,
    route: CAREER_SITE_ROUTE,
  },
  {
    title: "Job site",
    redirect: JOB_SITE_IDENTIFIERS,
    route: JOB_SITE_ROUTE,
  },
];

const TAB_CUSTOM_STYLES = (props) => css`
    border-bottom: none;
    background-color: ${props.active ? "#fff" : "#E2E8F0"};
    color: #3d4759;
    width: 132px;
    border-radius: 6px;
    height: 32px;
    &:hover {
      background-color: #eff3f8;
      border-bottom: none;
    }
  `;

const CareerAndJobSite = ({ localWidgetFilters, viewMode }) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false);
  const [selectedTab, setSelectedTab] = useState("");
  const [tabIdentifiers, setTabIdentifiers] = useState(TAB_OPTIONS[0]?.redirect);

  const { hierarchy, products, dashboards, models } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      dashboards: state.dashboards,
      models: state.models,
    }))
  );

  const { embedUrl, globalFilters, setEmbedUrl, currentProduct } =
    useGlobalFiltersStore(
      useShallow((state) => ({
        embedUrl: state.embedUrl,
        globalFilters: state.globalFilters,
        setEmbedUrl: state.setEmbedUrl,
        currentProduct: state.currentProduct,
      }))
    );

  const { data: { data: campaigns = [] } = [], isLoading: isCampaignsLoading } =
    useFetchCampaigns(
      buildPayload(
        getFiltersForDashboard(localWidgetFilters),
        "career_site_events.utm_campaign",
        models
      )
    );

  const { data: { data: sources = [] } = [], isLoading: isSourcesLoading } =
    useFetchSources(
      buildPayload(
        getFiltersForDashboard(localWidgetFilters),
        "career_site_events.utm_source",
        models
      )
    );

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
      ...(!!campaigns?.length && selectedTab === "Career site" && { campaigns: JSON.stringify(campaigns) }),
      ...(!!sources?.length && selectedTab === "Career site" && { sources: JSON.stringify(sources) }),
    };
    return combined;
  }, [localWidgetFilters, selectedTab, campaigns, sources]);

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

    onTrackMixPanelEvent(
      "Date filter selected",
      {
        "Screen name": "Career and Job Analytics",
        "Date Selected": date
      }
    );
  };

  useEffect(() => {
    const tab = TAB_OPTIONS.find((item) => item.route === location.pathname);
    const toSet = tab?.title;
    setSelectedTab(toSet);
    setTabIdentifiers(tab?.redirect);
    if (toSet === "Career site" || toSet === "Job site") {
      const params = Object.fromEntries([...searchParams]);
      const dashboardId = !!tab?.redirect?.dashboardMapIdentifierKey
        ? dashboards?.[tab?.redirect?.dashboardMapIdentifierKey]?.id
        : "";
      if (!!dashboardId) {
        params[LOOKER_FILTER_KEYS.DASHBOARD_ID] =
          dashboards[tab?.redirect?.dashboardMapIdentifierKey]?.id;
      }
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      setSearchParams(urlSearchParams);
    }
  }, [location.pathname, searchParams]);

  useEffect(() => {
    setEmbedUrl("");
    const params = Object.fromEntries([...searchParams]);
    if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
      delete params[LOOKER_FILTER_KEYS.FILTER_ID]
      setSearchParams(params);
    }
  }, [selectedTab])

  useEffect(() => {
    if (!!globalFilters) {
      const { [LOOKER_FILTER_KEYS.DATE]: date } = globalFilters;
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
    Mixpanel.trackEvent("Career and Job Site Analytics Opened", {});
  }, []);

  const doesBothCsJsExist = products?.filter(item => [CAREER_SITE_IDENTIFIERS.productKey, JOB_SITE_IDENTIFIERS.productKey].includes(item.productKey))?.length == 2

  const isLoading = !products?.length || !hierarchy || !embedUrl;

  const isLocked = isProductLocked({ products, hierarchy, globalFilters, currentProduct });

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters);
    const entity =
      results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
      "";
    return (
      <Upgrade entity={entity} {...CAREER_SITE_IDENTIFIERS.unlockDetails} />
    );
  }

  return (
    <CareerAndJobSiteContainer>
      <HeaderContainer isTabView={doesBothCsJsExist}>
        {
          doesBothCsJsExist && (
            <TabContainer>
              <Tab
                options={TAB_OPTIONS}
                selected={selectedTab}
                onTabChange={setSelectedTab}
                linkKey="route"
                tabOptionStyle={TAB_CUSTOM_STYLES}
              />
            </TabContainer>
          )
        }
        <Subheader
          title={doesBothCsJsExist ? "" : currentProduct?.display}
          entity={
            getSelectedEntityName(hierarchy, globalFilters, tabIdentifiers).name
          }
          entityType={
            getSelectedEntityName(hierarchy, globalFilters, tabIdentifiers).type
          }
          viewMode={viewMode}
        />
        <FiltersContainer isTabView={doesBothCsJsExist}>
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
          (!!embedUrl && !isLoading) && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
              onDbLoad={toggleDbLoading}
            />
          )}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
      </ContentContainer>
    </CareerAndJobSiteContainer>
  );
};

export default CareerAndJobSite;
