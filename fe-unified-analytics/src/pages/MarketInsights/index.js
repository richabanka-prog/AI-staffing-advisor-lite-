import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  MarketInsightsContainer,
  Title,
  FiltersContainer,
  EmptyContainer,
  HeaderContainer,
} from "./styles";

import { useFetchCategoriesAndLocationsData } from "../../api/marketingInsights";
import {
  CATEGORY_ID,
  CATEGORY_LABEL,
  LOCATION_ID,
  LOCATION_LABEL,
  SEARCH_PARAMS_KEYS,
} from "./constants";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import MultiSelectDropdown from "../../components/common/MultiSelectDropdown";
import {
  DEVICE_SIZES_PX,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../constants/AppConstants";
import Loader from "../../components/common/Loader";
import PremiumFeature from "../../components/common/PremiumFeature";
import { useSearchParams } from "react-router-dom";
import Mixpanel from "../../services/MixPanel";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const PAGE_TITLE = "Market Insights";

const NEW_YORK_LOCATION_ID = "268";

const MULTISELECT_DROPDOWN_MENU_STYLE = {
  marginTop: "0",
  zIndex: "3",
};

const MULTISELECT_OPTIONS_CONTAINER_STYLE = {
  maxHeight: "10rem",
};

const MULTISELECT_DROPDOWN_BUTTON_STYLE = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "1rem",
  backgroundColor: "#ffffff",
  padding: "0.5rem 1rem",
  border: "1px solid rgba(0, 0, 0, 0.12)",
  borderRadius: "0.3rem",
  color: "#374151",
  fontSize: "0.9rem",
  fontWeight: "500",
  cursor: "pointer",
  maxWidth: "20rem",
};

const dropdownFormatter = (key, selectedOptionLabel) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{selectedOptionLabel || ""}</span>
  </>
);

const MarketInsights = () => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { dashboards, embedUrl } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
    embedUrl: state.embedUrl,
  })))
  const { globalFilters } = useGlobalFiltersStore()

  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  const combinedFilters = useMemo(() => {
    return {
      ...globalFilters,
      ...(category && { category }),
      ...(location && { location }),
    };
  }, [globalFilters, category, location]);

  const { clientId, agencyId } = combinedFilters || {};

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
    {
      agencyId: agencyId || "",
      clientId: clientId || "",
    },
    category
  );

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setSearchParams({
      ...params,
      [SEARCH_PARAMS_KEYS.CATEGORY_ID]:
        params[SEARCH_PARAMS_KEYS.CATEGORY_ID] || "",
      [SEARCH_PARAMS_KEYS.LOCATION_ID]:
        params[SEARCH_PARAMS_KEYS.LOCATION_ID] || "",
    });
  }, []);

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
  }, [isCategoriesListLoading, categoriesList]);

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
  }, [isLocationsListLoading, locationsList]);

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

  return (
    <MarketInsightsContainer>
      <HeaderContainer>
        <Title>{PAGE_TITLE}</Title>
        <PremiumFeature />
      </HeaderContainer>
      <FiltersContainer>
        <MultiSelectDropdown
          options={categoriesList
            ?.map((item) => ({
              [CATEGORY_ID]: `${item[CATEGORY_ID]}`,
              [CATEGORY_LABEL]: `${item[CATEGORY_LABEL]}`,
            }))
            .filter((item) => !!item[CATEGORY_ID] && !!item[CATEGORY_LABEL])}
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
          options={locationsList
            ?.map((item) => ({
              [LOCATION_ID]: `${item[LOCATION_ID]}`,
              [LOCATION_LABEL]: `${item[LOCATION_LABEL]}`,
            }))
            .filter((item) => !!item[LOCATION_ID] && !!item[LOCATION_LABEL])}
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
      {
        !!embedUrl && !!categoriesList?.length && !!locationsList?.length && (
          <EmbeddedDashboard
            dashboardId={dashboards?.marketInsights?.id}
            embedURL={embedUrl}
            lookerFilter={globalFilters}
            localWidgetFilters={combinedFilters}
          />
        )
      }
      {
        (isCategoriesListLoading || isLocationsListLoading || !embedUrl) && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )
      }
    </MarketInsightsContainer >
  );
};

export default MarketInsights;
