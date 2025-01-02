import React, { useEffect, useMemo, useState } from "react";
import { Routes, useSearchParams, Route, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  MarketInsightsContainer,
  Title,
  FiltersContainer,
  EmptyContainer,
  HeaderContainer,
  TabsContainer,
  ContentContainer
} from "./styles";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import MultiSelectDropdown from "../../components/common/MultiSelectDropdown";
import PremiumFeature from "../../components/common/PremiumFeature";
import Loader from "../../components/common/Loader";
import Tab from "../../components/common/Tab";
import Locked from "./Locked";

import {
  CATEGORY_ID,
  CATEGORY_LABEL,
  LOCATION_ID,
  LOCATION_LABEL,
  SEARCH_PARAMS_KEYS,
  TABS,
  CATEGORY_DEFAULT,
  LOCATION_DEFAULT,
  PAGE_TITLE,
  NEW_YORK_LOCATION_ID,
  MULTISELECT_DROPDOWN_MENU_STYLE,
  MULTISELECT_OPTIONS_CONTAINER_STYLE,
  MULTISELECT_DROPDOWN_BUTTON_STYLE,
} from "./constants";
import { getAgencyId, dropdownFormatter } from "./helpers";

import {
  DEVICE_SIZES_PX,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import Mixpanel from "../../services/MixPanel";
import { useFetchCategoriesAndLocationsData, useFetchCompetitors, useFetchCompetitorsLocationsData } from "../../api/marketingInsights";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import CompetitorInsights from "../CompetitorInsights";
import { buildCompetitorsLocationsPayload, buildCompetitorsPayload } from "./apiHelpers";
import { COMPETITOR_INSIGHTS_ROUTE, COMPETITOR_INSIGHTS_ROUTE_IDENTIFIER } from "../../constants/AppRoutes";

const MarketInsights = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  const locationGlobal = useLocation();
  const navigate = useNavigate();


  const {
    models,
    dashboards,
    hierarchy,
    showCompetitorInsights
  } = useGlobalDataStore(
    useShallow((state) => ({
      models: state.models,
      dashboards: state.dashboards,
      hierarchy: state.hierarchy,
      showCompetitorInsights: state.showCompetitorInsights
    }))
  );

  const {
    globalFilters,
    embedUrl,
    setCurrentProduct
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      embedUrl: state.embedUrl,
      setCurrentProduct: state.setCurrentProduct
    }))
  );

  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [selectedTab, setSelectedTab] = useState(TABS[0].title);

  const agencyId = getAgencyId({ hierarchy, filters: globalFilters })

  const [
    {
      data: { data: categoriesList = [] } = {},
      isLoading: isCategoriesListLoading,
    },
    {
      data: { data: locationsList = [] } = {},
      isLoading: isLocationsListLoading,
    },
  ] = useFetchCategoriesAndLocationsData(
    globalFilters,
    category,
    models,
    selectedTab === TABS[0].title
  );

  const { data: { data: competitors = [] } = [], isLoading: isCompetitorsLoading } =
    useFetchCompetitors(
      globalFilters,
      buildCompetitorsPayload({ ...globalFilters, [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId }, models),
      selectedTab === TABS[1].title
    );

  const { data: { data: competitorsLocations = [] } = [], isLoading: isCompetitorsLocationsLoading } =
    useFetchCompetitorsLocationsData(
      globalFilters,
      buildCompetitorsLocationsPayload({ ...globalFilters, [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId }, models),
      selectedTab === TABS[1].title
    );

  const combinedFilters = useMemo(() => {
    return {
      ...globalFilters,
      ...(category && { category }),
      ...(location && { location }),
      ...(!!competitors?.length && selectedTab === TABS[1].title && { competitors: JSON.stringify(competitors) }),
    };
  }, [globalFilters, category, location, competitors]);

  const categories = useMemo(() => {
    if (!categoriesList?.length) return [CATEGORY_DEFAULT]
    return categoriesList
      .map((item) => ({
        [CATEGORY_ID]: `${item[CATEGORY_ID]}`,
        [CATEGORY_LABEL]: `${item[CATEGORY_LABEL]}`,
      }))
      ?.filter((item) => !!item[CATEGORY_ID] && !!item[CATEGORY_LABEL])
  }, [categoriesList])

  const locations = useMemo(() => {
    if (selectedTab === TABS[0].title) {
      if (!locationsList?.length) return [LOCATION_DEFAULT]
      return locationsList
        .map((item) => ({
          [LOCATION_ID]: `${item[LOCATION_ID]}`,
          [LOCATION_LABEL]: `${item[LOCATION_LABEL]}`,
        }))
        .filter((item) => !!item[LOCATION_ID] && !!item[LOCATION_LABEL])
    }
    if (selectedTab === TABS[1].title) {
      console.log({ competitorsLocations })
      if (!competitorsLocations?.length) return []
      return competitorsLocations
        .map((item) => ({
          [LOCATION_ID]: `${item[LOCATION_ID]}`,
          [LOCATION_LABEL]: `${item[LOCATION_LABEL]}`,
        }))
        .filter((item) => !!item[LOCATION_ID] && !!item[LOCATION_LABEL])
    }
  }, [locationsList, competitorsLocations, selectedTab])

  const handleTabChange = (opt) => {
    setSelectedTab(opt?.title)
    const params = Object.fromEntries([...searchParams]);
    params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboards[opt?.dashboardMapIdentifierKey].id
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    setCurrentProduct(opt)
    navigate({
      pathname: opt?.route,
      search: urlSearchParams,
    });
  }

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setSearchParams({
      ...params,
      [SEARCH_PARAMS_KEYS.CATEGORY_ID]:
        params[SEARCH_PARAMS_KEYS.CATEGORY_ID] || "",
      [SEARCH_PARAMS_KEYS.LOCATION_ID]:
        params[SEARCH_PARAMS_KEYS.LOCATION_ID] || "",
    });
  }, [searchParams]);

  useEffect(() => {
    if (!isCategoriesListLoading && categoriesList?.length) {
      const params = Object.fromEntries([...searchParams]);
      const categoryId = params[SEARCH_PARAMS_KEYS.CATEGORY_ID];
      const categoryObj = categoriesList.find(
        (obj) => obj[CATEGORY_ID] === categoryId
      );

      if (!!categoryObj) {
        setCategory(categoryId);
        setSearchParams({
          ...params,
          [SEARCH_PARAMS_KEYS.CATEGORY_ID]: categoryId,
        });
      } else {
        setCategory(categoriesList?.[0]?.[CATEGORY_ID]);
        setSearchParams({
          ...params,
          [SEARCH_PARAMS_KEYS.CATEGORY_ID]: categoriesList?.[0]?.[CATEGORY_ID],
        });
      }
    }
  }, [isCategoriesListLoading, categoriesList, searchParams]);

  useEffect(() => {
    if (!isLocationsListLoading && locationsList?.length) {
      const params = Object.fromEntries([...searchParams]);
      const locationId = params[SEARCH_PARAMS_KEYS.LOCATION_ID];

      const paramLocationObj = locationsList.find(
        (obj) => obj[LOCATION_ID] === locationId
      );

      const newYorkLocationObj = locationsList.find(
        (obj) => obj[LOCATION_ID] === NEW_YORK_LOCATION_ID
      );
      if (!!paramLocationObj) {
        setLocation(locationId);
        setSearchParams({
          ...params,
          [SEARCH_PARAMS_KEYS.LOCATION_ID]: locationId,
        });
      } else if (!!newYorkLocationObj) {
        setLocation(newYorkLocationObj?.[LOCATION_ID]);
        setSearchParams({
          ...params,
          [SEARCH_PARAMS_KEYS.LOCATION_ID]: newYorkLocationObj?.[LOCATION_ID],
        });
      } else {
        setLocation(locationsList?.[0]?.[LOCATION_ID]);
        setSearchParams({
          ...params,
          [SEARCH_PARAMS_KEYS.LOCATION_ID]: locationsList?.[0]?.[LOCATION_ID],
        });
      }
    }
  }, [isLocationsListLoading, locationsList, searchParams]);

  useEffect(() => {
    if (locationGlobal?.pathname === COMPETITOR_INSIGHTS_ROUTE) {
      setSelectedTab(TABS[1].title)
    } else {
      setSelectedTab(TABS[0].title)
    }
  }, [locationGlobal])

  useEffect(() => {
    Mixpanel.trackEvent("Market Insights Opened", {});
  }, []);

  const handleUpdateCategory = (updatedValue) => {
    const params = Object.fromEntries([...searchParams]);
    setCategory(updatedValue);
    setSearchParams({
      ...params,
      [SEARCH_PARAMS_KEYS.CATEGORY_ID]: updatedValue,
    });
    const categoryObj = categoriesList.find(
      (item) => item[CATEGORY_ID] === updatedValue
    );
    Mixpanel.trackEvent("Job Category Selected", {
      "Screen name": "Market Insights",
      "Job Category Selected": categoryObj[CATEGORY_LABEL],
    });
  };

  const handleUpdateLocation = (updatedValue) => {
    const params = Object.fromEntries([...searchParams]);
    setLocation(updatedValue);
    setSearchParams({
      ...params,
      [SEARCH_PARAMS_KEYS.LOCATION_ID]: updatedValue,
    });
    const locationObj = locationsList.find(
      (item) => item[LOCATION_ID] === updatedValue
    );
    Mixpanel.trackEvent("Location Selected", {
      "Screen name": "Market Insights",
      "Location Selected": locationObj[LOCATION_LABEL],
    });
  };

  const canShowCompetitorInsights = (selectedTab === TABS[1].title && globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID] && !!showCompetitorInsights)
  const lockType = !showCompetitorInsights ? "unlock" : "locked"

  return (
    <MarketInsightsContainer>
      <HeaderContainer>
        <Title>{PAGE_TITLE}</Title>
        <PremiumFeature />
      </HeaderContainer>
      <FiltersContainer>
        <MultiSelectDropdown
          options={categories}
          selected={category}
          idKey={CATEGORY_ID}
          valueKey={CATEGORY_LABEL}
          onChange={handleUpdateCategory}
          title="Category"
          displayFormatterHtml={(selectedOption) =>
            dropdownFormatter("Category", selectedOption?.[CATEGORY_LABEL])
          }
          dropdownButtonStyle={
            window.innerWidth > DEVICE_SIZES_PX.MOBILE
              ? MULTISELECT_DROPDOWN_BUTTON_STYLE
              : {
                ...MULTISELECT_DROPDOWN_BUTTON_STYLE,
                maxWidth: "100%",
                width: "100%",
              }
          }
          dropdownMenuStyle={
            window.innerWidth > DEVICE_SIZES_PX.MOBILE
              ? MULTISELECT_DROPDOWN_MENU_STYLE
              : { ...MULTISELECT_DROPDOWN_MENU_STYLE, width: "100%" }
          }
          customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
          style={
            window.innerWidth > DEVICE_SIZES_PX.MOBILE ? {} : { width: "100%" }
          }
        />
        <MultiSelectDropdown
          options={locations}
          idKey={LOCATION_ID}
          valueKey={LOCATION_LABEL}
          selected={location}
          onChange={handleUpdateLocation}
          title="Location"
          displayFormatterHtml={(selectedOption) =>
            dropdownFormatter("Location", selectedOption?.[LOCATION_LABEL])
          }
          dropdownButtonStyle={
            window.innerWidth > DEVICE_SIZES_PX.MOBILE
              ? MULTISELECT_DROPDOWN_BUTTON_STYLE
              : {
                ...MULTISELECT_DROPDOWN_BUTTON_STYLE,
                maxWidth: "100%",
                width: "100%",
              }
          }
          dropdownMenuStyle={
            window.innerWidth > DEVICE_SIZES_PX.MOBILE
              ? MULTISELECT_DROPDOWN_MENU_STYLE
              : { ...MULTISELECT_DROPDOWN_MENU_STYLE, width: "100%" }
          }
          customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
          style={
            window.innerWidth > DEVICE_SIZES_PX.MOBILE ? {} : { width: "100%" }
          }
        />
      </FiltersContainer>
      <TabsContainer>
        <Tab
          options={TABS}
          selected={selectedTab}
          onTabChange={handleTabChange}
        />
      </TabsContainer>
      <ContentContainer>
        <Routes>
          <Route path={`/${COMPETITOR_INSIGHTS_ROUTE_IDENTIFIER}`} element={
            canShowCompetitorInsights ? (
              <EmbeddedDashboard
                embedURL={embedUrl}
                lookerFilter={globalFilters}
                localWidgetFilters={combinedFilters}
              />
            ) : (
              <Locked type={lockType} />
            )
            // <CompetitorInsights />
          } />
          <Route path={"/"} element={
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
            />
          } />
        </Routes>
        {
          (!!embedUrl && !!categories?.length && !!locations?.length) && (
            <Outlet />
          )
        }
      </ContentContainer>
      {(isCategoriesListLoading || isLocationsListLoading || !embedUrl) && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )}
    </MarketInsightsContainer>
  );
};

export default MarketInsights;
