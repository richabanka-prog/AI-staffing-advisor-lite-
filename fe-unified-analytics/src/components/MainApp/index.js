import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import NavBar from "../NavBar";
import MainContent from "../MainContent";
import Loader from '../common/Loader'
import EmbeddedDashboard from "../EmbeddedDashboard";

import {
  fetchLookerEmbededURL,
  handleFetchAndSaveAccessToken,
  fetchHierarchyData,
} from "../../helpers/commonHelper";

import { StyledContainer, MainAppContainer, EmptyContainer } from "./styles";
import { LOOKER_FILTER_KEYS, DASHBOARD_MAP } from "../../constants/AppConstants";

import Modal from "../common/Modal";
import Dialog from "../common/Dialog";

function MainApp() {
  let [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(true);
  const [isDataLoaded, toggleDataLoaded] = useState(false);
  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [dashboards, setDashboards] = useState(null);
  const [isFilterUpdated, setIsFilterUpdated] = useState(false);
  const [lookerFilter, setLookerFilter] = useState(null);
  const [username, setUsername] = useState("");
  const [localWidgetFilters, setLocalWidgetFilters] = useState(null);
  const [isDialogOpen, toggleDialog] = useState(false);
  const [viewMoreDb, setViewMoreDb] = useState(null)

  async function getEmbeddedURL(params) {
    const paramsToPass = {
      ...(params[LOOKER_FILTER_KEYS.CLIENT_ID] && { clientIds: params[LOOKER_FILTER_KEYS.CLIENT_ID] }),
      ...(params[LOOKER_FILTER_KEYS.AGENCY_ID] && { agencyIds: params[LOOKER_FILTER_KEYS.AGENCY_ID] }),
    };
    const lookerEmbedData = await fetchLookerEmbededURL(paramsToPass);
    setEmbedURL(lookerEmbedData.embedUrl);
    setDashboards(lookerEmbedData.dashboards);
  }

  async function getHierarchyData() {
    const hierarchyData = await fetchHierarchyData();
    setHierarchyData(hierarchyData);
  }

  function saveUsername() {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const parsed = JSON.parse(atob(token.split(".")[1]));
      setUsername(parsed.name);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = Object.fromEntries([...searchParams])
        await handleFetchAndSaveAccessToken();
        await getEmbeddedURL(params);
        await getHierarchyData();
        saveUsername();
        toggleDataLoaded(true);
        if (Object.keys(params).length > 0) {
          setLookerFilter({
            ...params,
          })
        }
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    fetchData();
    toggleDataLoaded(true);
  }, []);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const params = Object.fromEntries([...searchParams])
    if (!params[LOOKER_FILTER_KEYS.DASHBOARD_ID]) {
      params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboards?.client.id;
    }
    console.log("search params in url", params)
    setLookerFilter({
      ...params,
    })
    setIsFilterUpdated(true)
    setLocalWidgetFilters(null);
  }, [searchParams, dashboards]);

  useEffect(() => {
    window.onmessage = (event) => {
      if (event.data?.type === "filter") {
        console.log("Parent received successfully in main content.", event);
        console.log("Updating dashboard filters", event.data.payload);
        setLocalWidgetFilters({ ...event.data.payload })
      }
      if (event.data?.type === "viewMore") {
        console.log("View more", event.data)
        setLookerFilter({
          ...lookerFilter,
          [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards[event.data?.widget.dashboardKey].id
        })
        setViewMoreDb(event.data?.widget)
        toggleDialog(true)
      }
      if (event.data?.type === "config") {
        console.log("Filter change", event.data)
        setLookerFilter({
          ...lookerFilter,
          customConfig: JSON.stringify(event?.data?.payload),
        })
      }
    };
    return () => {
      window.onmessage = null;
    }
  }, [dashboards]);

  if (!isDataLoaded) {
    return (
      <EmptyContainer>
        <Loader size="large" />
      </EmptyContainer>
    )
  }
  return (
    <MainAppContainer>
      <NavBar
        onMenuClick={toggleDrawer}
        hierarchyData={hierarchyData}
        // updateLookerFilter={updateLookerFilter}
        lookerFilter={lookerFilter}
        username={username}
        dashboards={dashboards}
        setIsFilterUpdated={setIsFilterUpdated}
      />
      {/* <Sidebar
          className={`drawer_container ${!isOpen ? "exit" : ""}`}
          isOpen={isOpen}
        /> */}
      <StyledContainer>
        <MainContent
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          localWidgetFilters={localWidgetFilters}
          // updateFilter={setLookerFilter}
          username={username}
          hierarchyData={hierarchyData}
          isFilterUpdated={isFilterUpdated}
          setIsFilterUpdated={setIsFilterUpdated}
        />
        {
          isDialogOpen && (
            <Modal onClose={() => toggleDialog(false)}>
              <Dialog title={viewMoreDb?.title} onClose={() => toggleDialog(false)}>
                <EmbeddedDashboard
                  id={dashboards[viewMoreDb?.dashboardKey]?.id}
                  embedURL={embedURL}
                  lookerFilter={lookerFilter}
                  localWidgetFilters={localWidgetFilters}
                  // updateFilter={updateFilter}
                  isFilterUpdated={isFilterUpdated}
                  setIsFilterUpdated={setIsFilterUpdated}
                />
              </Dialog>
            </Modal>
          )
        }
      </StyledContainer>
    </MainAppContainer>
  );
}
export default MainApp;
