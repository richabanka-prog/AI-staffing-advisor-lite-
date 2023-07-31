import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, Route, Routes, Outlet, useLocation } from "react-router-dom";

import NavBar from "../NavBar";
import MainContent from "../MainContent";
import Loader from "../common/Loader";
import ViewMore from "../ViewMore";
import Sidebar from "../Sidebar"

import {
  handleFetchAndSaveAccessToken,
  fetchHierarchyData,
  fetchEntityCountData,
  fetchLookerEmbededURL
} from "../../helpers/commonHelper";

import CURRENCY_LIST_OBJ from "../../constants/currenciesList";

import {
  Wrapper,
  MainAppContainer,
  EmptyContainer,
  ContentContainer
} from "./styles";

import Modal from "../common/Modal";
import Dialog from "../common/Dialog";

import Reports from "../../pages/Reports";

import { getEntityCountPayload, getPageType } from "./helpers";
import { saveLookerAccessToken } from "../../helpers/authHelper";
import {
  LOOKER_FILTER_KEYS,
  CURRENCY_KEYS,
} from "../../constants/AppConstants";

const usePrevLocation = (location) => {
  const prevLocRef = useRef(location)
  useEffect(() => {
    prevLocRef.current = location
  }, [location])

  return prevLocRef.current
}

function MainApp() {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation()
  const prevLocation = usePrevLocation(location)
  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [dashboards, setDashboards] = useState(null);
  const [isDataLoaded, toggleDataLoaded] = useState(false)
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
  const [currency, setCurrency] = useState(CURRENCY_KEYS.DOLLAR);
  const [showPublisherFilter, setShowPublisherFilter] = useState(true);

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
    setCurrency(lookerEmbedData.primaryCurrency.toLowerCase())
    setTimezone(lookerEmbedData.timezone);
    setShowPublisherFilter(lookerEmbedData.showPublisherFilter);
    if (!!lookerEmbedData.authToken) {
      saveLookerAccessToken(lookerEmbedData.authToken)
    }
  }

  async function getHierarchyData() {
    const hierarchyData = await fetchHierarchyData();
    setHierarchyData(hierarchyData);
  }

  const saveUsername = () => {
    const token = localStorage.getItem("accessToken");
    let username = ""
    if (token) {
      username = JSON.parse(atob(token.split(".")[1]))?.name;
    }
    setUsername(username)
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = Object.fromEntries([...searchParams]);
        await handleFetchAndSaveAccessToken();
        saveUsername();
        await getEmbeddedURL(params);
        toggleDataLoaded(true);
        await getHierarchyData();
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
    if (!hierarchyData) {
      fetchData();
      toggleDataLoaded(true);
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = Object.fromEntries([...searchParams]);
        toggleDataLoaded(false)
        await getEmbeddedURL(params);
        toggleDataLoaded(true);
      } catch (error) {
        console.log(error);
      } finally {
      }
    }
    if ((location.pathname !== prevLocation?.pathname) && (location.pathname === "/")) {
      setEmbedURL("")
      fetchData()
    }
  }, [location, prevLocation])

  useEffect(() => {
    if (!!hierarchyData) {
      if (!!entityCountData) {
        setEntityCountData(null);
      }
      getEntityCount({ agencyId, clientId, campaignId, jobGroupId });
    }
  }, [agencyId, clientId, campaignId, jobGroupId, hierarchyData]);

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
      console.log("window meessage", event.data)
      if (event.data?.type === "localFilter") {
        console.log("Parent received successfully in main content.", event);
        console.log("Updating dashboard local filters", event.data.payload);
        setLocalWidgetFilters({ ...event.data.payload });
      }
      if (event.data?.type === "viewMore") {
        console.log("View more", event.data);
        setViewMoreDb(event.data?.widget);
        // toggleDialog(true);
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

  return (
    <MainAppContainer>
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
        onCurrencyChange={(cur) => setCurrency(cur)}
      />
      <Wrapper>
        <Sidebar />
        <ContentContainer>
          <Routes>
            <Route path="/reports/*" element={<Reports currency={currency} showPublisherFilter={showPublisherFilter} />} />
            <Route path="/*" element={<MainContent
              embedURL={embedURL}
              lookerFilter={lookerFilter}
              localWidgetFilters={localWidgetFilters}
              username={username}
              isFilterUpdated={isFilterUpdated}
              setIsFilterUpdated={setIsFilterUpdated}
              entityCountData={entityCountData}
              showPublisherFilter={showPublisherFilter}
              viewMoreDb={viewMoreDb}
              dashboards={dashboards}
            />} />
          </Routes>
          {
            !isDataLoaded && (
              <EmptyContainer>
                <Loader size="medium" />
              </EmptyContainer>
            )
          }
          {
            !!isDataLoaded && (
              <Outlet />
            )
          }
          {/* {isDialogOpen && (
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
        </ContentContainer>
      </Wrapper>
    </MainAppContainer>
  );
}
export default MainApp;
