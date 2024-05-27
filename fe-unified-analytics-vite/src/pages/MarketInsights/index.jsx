import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { MarketInsightsContainer, Title, FiltersContainer } from "./styles";

import { useFetchCategoriesAndLocationsData } from "../../api/marketingInsights";
import {
  CATEGORY_ID,
  CATEGORY_LABEL,
  LOCATION_ID,
  LOCATION_LABEL,
} from "./constants";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import MultiSelectDropdown from "../../components/common/MultiSelectDropdown";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const PAGE_TITLE = "Market Insights";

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
    <span>{selectedOptionLabel}</span>
  </>
);

const MarketInsights = () => {
  const { dashboards, embedUrl } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
    embedUrl: state.embedUrl,
  })))
  const { globalFilters } = useGlobalFiltersStore()

  const [category, setCategory] = useState(null);
  const [location, setLocation] = useState(null);

  const combinedFilters = useMemo(() => {
    return {
      ...globalFilters,
      ...(category && { category }),
      ...(location && { location }),
    };
  }, [globalFilters, category, location]);

  const [
    {
      data: { data: categoriesList = [] } = {},
      isLoading: isCategoriesListLoading,
    },
    {
      data: { data: locationsList = [] } = {},
      isLoading: isLocationsListLoading,
    },
  ] = useFetchCategoriesAndLocationsData(globalFilters);

  useEffect(() => {
    if (!isCategoriesListLoading && categoriesList?.length) {
      setCategory(categoriesList?.[0]?.[CATEGORY_ID]);
    }
  }, [isCategoriesListLoading]);

  useEffect(() => {
    if (!isLocationsListLoading && locationsList?.length) {
      setLocation(locationsList?.[0]?.[LOCATION_ID]);
    }
  }, [isLocationsListLoading]);

  return (
    <MarketInsightsContainer>
      <Title>{PAGE_TITLE}</Title>
      <FiltersContainer>
        {!!categoriesList?.filter(
          (item) => !!item[CATEGORY_ID] && !!item[CATEGORY_LABEL]
        )?.length &&
          !!category && (
            <MultiSelectDropdown
              options={categoriesList?.filter(
                (item) => !!item[CATEGORY_ID] && !!item[CATEGORY_LABEL]
              )}
              selected={category}
              idKey={CATEGORY_ID}
              valueKey={CATEGORY_LABEL}
              onChange={setCategory}
              title="Category"
              displayFormatterHtml={(selectedOption) =>
                dropdownFormatter("Category", selectedOption[CATEGORY_LABEL])
              }
              dropdownButtonStyle={MULTISELECT_DROPDOWN_BUTTON_STYLE}
              dropdownMenuStyle={MULTISELECT_DROPDOWN_MENU_STYLE}
              customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
            />
          )}
        {!!locationsList?.filter(
          (item) => !!item[LOCATION_ID] && !!item[LOCATION_LABEL]
        ).length &&
          !!location && (
            <MultiSelectDropdown
              options={locationsList.filter(
                (item) => !!item[LOCATION_ID] && !!item[LOCATION_LABEL]
              )}
              idKey={LOCATION_ID}
              valueKey={LOCATION_LABEL}
              selected={location}
              onChange={setLocation}
              title="Location"
              displayFormatterHtml={(selectedOption) =>
                dropdownFormatter("Location", selectedOption[LOCATION_LABEL])
              }
              dropdownButtonStyle={MULTISELECT_DROPDOWN_BUTTON_STYLE}
              dropdownMenuStyle={MULTISELECT_DROPDOWN_MENU_STYLE}
              customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
            />
          )}
      </FiltersContainer>
      {!!embedUrl && !!categoriesList?.length && !!locationsList?.length && (
        <EmbeddedDashboard
          dashboardId={dashboards?.marketInsights?.id}
          embedURL={embedUrl}
          lookerFilter={globalFilters}
          localWidgetFilters={combinedFilters}
        />
      )}
    </MarketInsightsContainer>
  );
};

export default MarketInsights;
