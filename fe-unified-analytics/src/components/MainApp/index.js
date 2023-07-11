import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import NavBar from "../NavBar";
import MainContent from "../MainContent";
import Loader from "../common/Loader";
import EmbeddedDashboard from "../EmbeddedDashboard";
import ViewMore from "../ViewMore";
import Sidebar from "../Sidebar"

import {
  fetchLookerEmbededURL,
  handleFetchAndSaveAccessToken,
  fetchHierarchyData,
  fetchEntityCountData,
} from "../../helpers/commonHelper";

import CURRENCY_LIST_OBJ from "../../constants/currenciesList";

import { StyledContainer, MainAppContainer, EmptyContainer } from "./styles";
import {
  LOOKER_FILTER_KEYS,
  DASHBOARD_MAP,
  HIRING_FUNNEL_CONFIG,
  HIRING_FUNNEL_FILTER_CONFIG,
  PUBLISHER_ANALYSIS_FILTER_CONFIG,
  COMPARE_CONFIG,
  PUBLISHER_ANALYSIS_TABLE_CONFIG,
  COMPARE_FILTER_CONFIG,
  COMPARE_VIEW_MORE_CONFIG,
  TIME_DISTRIBUTION_CONFIG,
  TIME_DISTRIBUTION_CONFIG_HOME,
  GEOGRAPHIC_DISTRIBUTION_CONFIG_HOME,
  CURRENCY_KEYS,
  PUBLISHER_ANALYSIS_CONFIG_HOME,
} from "../../constants/AppConstants";

import Modal from "../common/Modal";
import Dialog from "../common/Dialog";

import TableWidget from "../../widgets/TableWidget";
import FilterWidget from "../../widgets/FilterWidget";
import {
  COMPARE_DATA,
  GEOGRAPHIC_DISTRIBUTION,
  HIRING_FUNNEL_DATA,
  HIRING_FUNNEL_TABLE,
  PUBLISHER_ANALYSIS_DATA,
  PUBLISHER_ANALYSIS_TABLE,
  TIME_DISTRIBUTION,
} from "../../constants/SampleData";
import {
  HIRING_FUNNEL_TABLE_CONFIG,
  GEOGRAPHIC_DISTRIBUTION_METRICS_FILTER_CONFIG,
} from "../../constants/AppConstants";
import CompareWidget from "../../widgets/CompareWidget";
import { onFilterChangeInViewMore } from "../../Filters";
import HiringFunnelWidget from "../../widgets/HiringFunnelWidget";
import TimeDistributionWidget from "../../widgets/TimeDistributionWidget";
import PublisherAnalysisWidget from "../../widgets/PublisherAnalysisWidget";
import GeographicDistributionWidget from "../../widgets/GeographicDistributionWidget";
import { getEntityCountPayload, getPageType } from "./helpers";
import MainSummaryWidget from "../../widgets/OverviewWidget";
import Tab from "../common/Tab";
import Reports from "../../pages/Reports";

function MainApp() {
  let [searchParams, setSearchParams] = useSearchParams();
  const [isDataLoaded, toggleDataLoaded] = useState(false);
  const [isSidebarOpen, toggleSidebar] = useState(false)
  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [dashboards, setDashboards] = useState(null);
  const [isFilterUpdated, setIsFilterUpdated] = useState(false);
  const [lookerFilter, setLookerFilter] = useState(null);
  const [username, setUsername] = useState("");
  const [localWidgetFilters, setLocalWidgetFilters] = useState(null);
  const [isDialogOpen, toggleDialog] = useState(false);
  const [viewMoreDb, setViewMoreDb] = useState(null);
  const supportedCurrencies = Object.keys(CURRENCY_LIST_OBJ);
  const [primaryCurrency, setPrimaryCurrency] = useState(CURRENCY_KEYS.DOLLAR);
  const [entityCountData, setEntityCountData] = useState(null);
  const [timezone, setTimezone] = useState(null);

  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
  } = lookerFilter || {};

  async function getEmbeddedURL(params) {
    const paramsToPass = {
      ...(params[LOOKER_FILTER_KEYS.CLIENT_ID] && {
        clientIds: params[LOOKER_FILTER_KEYS.CLIENT_ID],
      }),
      ...(params[LOOKER_FILTER_KEYS.AGENCY_ID] && {
        agencyIds: params[LOOKER_FILTER_KEYS.AGENCY_ID],
      }),
      ...(params[LOOKER_FILTER_KEYS.CURRENCY_RATE] && {
        currencyRate: params[LOOKER_FILTER_KEYS.CURRENCY_RATE],
      }),
    };
    const lookerEmbedData = await fetchLookerEmbededURL(paramsToPass);
    setEmbedURL(lookerEmbedData.embedUrl);
    setDashboards(lookerEmbedData.dashboards);
    setPrimaryCurrency(lookerEmbedData.primaryCurrency.toLowerCase());
    setTimezone(lookerEmbedData.timezone);
  }

  async function getHierarchyData() {
    const hierarchyData = await fetchHierarchyData();
    setHierarchyData(hierarchyData);
  }

  async function getEntityCount({
    agencyId,
    clientId,
    campaignId,
    jobGroupId,
  }) {
    const payload = getEntityCountPayload({
      agencyId,
      clientId,
      campaignId,
      jobGroupId,
    });
    const pageType = getPageType({
      clientId,
      campaignId,
      jobGroupId,
    });
    const entityCountData = await fetchEntityCountData(payload, pageType);
    setEntityCountData(entityCountData);
  }

  function saveUsername() {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const parsed = JSON.parse(atob(token.split(".")[1]));
      setUsername(parsed.name);
    }
  }

  useEffect(() => {
    if (!!hierarchyData) {
      if (!!entityCountData) {
        setEntityCountData(null);
      }
      getEntityCount({ agencyId, clientId, campaignId, jobGroupId });
    }
  }, [agencyId, clientId, campaignId, jobGroupId, hierarchyData]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = Object.fromEntries([...searchParams]);
        await handleFetchAndSaveAccessToken();
        await getEmbeddedURL(params);
        await getHierarchyData();
        saveUsername();
        toggleDataLoaded(true);
        if (Object.keys(params).length > 0) {
          setLookerFilter({
            ...params,
          });
        }
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    fetchData();
    toggleDataLoaded(true);
  }, []);

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    if (!params[LOOKER_FILTER_KEYS.DASHBOARD_ID]) {
      params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboards?.client.id;
    }
    console.log("search params in url", params);
    setLookerFilter({
      ...params,
    });
    setIsFilterUpdated(true);
    setLocalWidgetFilters(null);
  }, [searchParams, dashboards]);

  useEffect(() => {
    window.onmessage = (event) => {
      if (event.data?.type === "localFilter") {
        console.log("Parent received successfully in main content.", event);
        console.log("Updating dashboard local filters", event.data.payload);
        setLocalWidgetFilters({ ...event.data.payload });
      }
      if (event.data?.type === "viewMore") {
        console.log("View more", event.data);
        setViewMoreDb(event.data?.widget);
        toggleDialog(true);
      }
      if (event.data?.type === "filter") {
        let agencyId, clientId, campaignId, jobGroupId;
        if (!!event.data.payload[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) {
          campaignId = event.data.payload[LOOKER_FILTER_KEYS.CAMPAIGN_ID];
          for (let item of hierarchyData) {
            const clients = item.clients;
            const client = clients.find((cl) => {
              const campaigns = cl.campaigns;
              return !!campaigns.find((c) => c.id === campaignId);
            });
            if (!!client) {
              clientId = client.id;
              agencyId = item.id;
              break;
            }
          }
          console.log({ clientId, agencyId, campaignId, jobGroupId });
          console.log("Updating global filters", event.data);
          const params = Object.fromEntries([...searchParams]);
          console.log("Existing filter params", params);
          if (!!clientId && !!agencyId && !!campaignId) {
            setSearchParams({
              ...params,
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
              [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
              [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.campaign?.id,
            });
          }
        } else if (!!event.data.payload[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
          jobGroupId = event.data.payload[LOOKER_FILTER_KEYS.JOB_GROUP_ID];
          for (const agency of hierarchyData) {
            for (const client of agency.clients) {
              for (const campaign of client.campaigns) {
                const jobGroup = campaign.jobGroups.find(
                  (group) => group.id === jobGroupId
                );
                if (jobGroup) {
                  agencyId = agency.id;
                  clientId = client.id;
                  campaignId = campaign.id;
                  break;
                }
              }
            }
          }
          console.log({ clientId, agencyId, campaignId, jobGroupId });
          console.log("Updating global filters", event.data);
          const params = Object.fromEntries([...searchParams]);
          console.log("Existing filter params", params);
          if (!!clientId && !!agencyId && !!campaignId && !!jobGroupId) {
            setSearchParams({
              ...params,
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
              [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
              [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
              [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.campaign?.id,
            });
          }
        }
      }
    };
    return () => {
      window.onmessage = null;
    };
  }, [dashboards, hierarchyData, searchParams, setSearchParams]);

  if (!isDataLoaded) {
    return (
      <EmptyContainer>
        <Loader size="large" />
      </EmptyContainer>
    );
  }
  return (
    <MainAppContainer>
      <Sidebar
        className={`drawer_container ${!isSidebarOpen ? "exit" : ""}`}
        isOpen={isSidebarOpen}
      />
      <StyledContainer>
        <NavBar
          hierarchyData={hierarchyData}
          lookerFilter={lookerFilter}
          username={username}
          dashboards={dashboards}
          setIsFilterUpdated={setIsFilterUpdated}
          setLookerFilter={setLookerFilter}
          supportedCurrencies={supportedCurrencies}
          primaryCurrency={primaryCurrency}
          timezone={timezone}
        />
        <Reports />
        {/* <MainContent
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          localWidgetFilters={localWidgetFilters}
          username={username}
          isFilterUpdated={isFilterUpdated}
          setIsFilterUpdated={setIsFilterUpdated}
          entityCountData={entityCountData}
        />
        {isDialogOpen && (
          <Modal onClose={() => toggleDialog(false)}>
            <Dialog
              title={viewMoreDb?.title}
              onClose={() => toggleDialog(false)}
            >
              <ViewMore
                dbDetails={viewMoreDb}
                dashboards={dashboards}
                lookerFilter={lookerFilter}
              />
            </Dialog>
          </Modal>
        )} */}
        {/* <HiringFunnelWidget data={HIRING_FUNNEL_DATA} config={HIRING_FUNNEL_CONFIG} filters={[{ displayValue: "CLICKS" }, { displayValue: "APPLIES" }]} /> */}
        {/* <TableWidget data={HIRING_FUNNEL_TABLE} config={HIRING_FUNNEL_TABLE_CONFIG} filters={[{ displayValue: "CLICKS" }, { displayValue: "APPLIES" }]} /> */}
        {/* <TableWidget data={PUBLISHER_ANALYSIS_TABLE} config={PUBLISHER_ANALYSIS_TABLE_CONFIG} /> */}
        {/* <FilterWidget data={HIRING_FUNNEL_DATA} config={HIRING_FUNNEL_FILTER_CONFIG} /> */}
        {/* <FilterWidget data={PUBLISHER_ANALYSIS_DATA} config={PUBLISHER_ANALYSIS_FILTER_CONFIG} onFilterChange={onFilterChangeInViewMore} filters={{ statsDisplayParameter1: "spend", statsDisplayParameter2: "cpc" }} /> */}
        {/* <FilterWidget data={PUBLISHER_ANALYSIS_DATA} config={COMPARE_FILTER_CONFIG} onFilterChange={onFilterChangeInViewMore} filters={["spend", "cpc"]} /> */}
        {/* <FilterWidget data={PUBLISHER_ANALYSIS_DATA} config={GEOGRAPHIC_DISTRIBUTION_METRICS_FILTER_CONFIG} onFilterChange={onFilterChangeInViewMore} filters={["spend", "cpc"]} /> */}
        {/* <CompareWidget data={COMPARE_DATA} config={COMPARE_CONFIG} /> */}
        {/* <CompareWidget data={COMPARE_DATA} config={COMPARE_VIEW_MORE_CONFIG} filters={["spend", "applies"]} onViewMore={() => { }} /> */}
        {/* <TimeDistributionWidget data={TIME_DISTRIBUTION} config={TIME_DISTRIBUTION_CONFIG_HOME} /> */}
        {/* <GeographicDistributionWidget data={GEOGRAPHIC_DISTRIBUTION} config={GEOGRAPHIC_DISTRIBUTION_CONFIG_HOME} /> */}
        {/* <MainSummaryWidget data={} /> */}
        {/* <PublisherAnalysisWidget data={PUBLISHER_ANALYSIS_DATA} config={PUBLISHER_ANALYSIS_CONFIG_HOME} /> */}
      </StyledContainer>
    </MainAppContainer>
  );
}
export default MainApp;
