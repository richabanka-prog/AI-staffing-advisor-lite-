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

function MainApp() {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation()
  const [isDataLoaded, toggleDataLoaded] = useState(false);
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
  const [currency, setCurrency] = useState(CURRENCY_KEYS.DOLLAR)

  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
  } = lookerFilter || {};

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

  useEffect(() => {
    console.log("loc", location)
    if (location.pathname !== "/") {
      setEmbedURL("");
    }
  }, [location])

  const onEmbeddedUrlLoad = (embedData, hierarchyData, username) => {
    const params = Object.fromEntries([...searchParams]);
    setEmbedURL(embedData.embedUrl);
    setDashboards(embedData.dashboards);
    setPrimaryCurrency(embedData.primaryCurrency.toLowerCase());
    setCurrency(embedData.primaryCurrency.toLowerCase())
    setTimezone(embedData.timezone);
    if (!!embedData.authToken) {
      saveLookerAccessToken(embedData.authToken)
    }
    setHierarchyData(hierarchyData)
    setUsername(username)
    toggleDataLoaded(true);
    if (Object.keys(params).length > 0) {
      setLookerFilter({
        ...params,
      });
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

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const params = Object.fromEntries([...searchParams]);
  //       // await handleFetchAndSaveAccessToken();
  //       // await getEmbeddedURL(params);
  //       // await getHierarchyData();
  //       // saveUsername();
  //       // toggleDataLoaded(true);
  //       if (Object.keys(params).length > 0) {
  //         setLookerFilter({
  //           ...params,
  //         });
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //     }
  //   };
  //   fetchData();
  // }, []);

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

  // if (!isDataLoaded) {
  //   return (
  //     <EmptyContainer>
  //       <Loader size="large" />
  //     </EmptyContainer>
  //   );
  // }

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
            <Route path="/reports/*" element={<Reports currency={currency} />} />
            <Route path="/*" element={<MainContent
              embedURL={embedURL}
              lookerFilter={lookerFilter}
              localWidgetFilters={localWidgetFilters}
              username={username}
              isFilterUpdated={isFilterUpdated}
              setIsFilterUpdated={setIsFilterUpdated}
              entityCountData={entityCountData}
              onEmbeddedUrlLoad={onEmbeddedUrlLoad}
            />} />
          </Routes>
          <Outlet />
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
          )}
        </ContentContainer>
      </Wrapper>
    </MainAppContainer>
  );
}
export default MainApp;
