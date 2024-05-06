import React, { useEffect, useMemo, useState } from "react";

import { MarketInsightsContainer, Title, FiltersContainer } from "./styles";

import Dropdown from "../../components/common/Dropdown";

import { useFetchCategoriesAndLocationsData } from "../../api/marketingInsights";
import {
  CATEGORY_ID,
  CATEGORY_LABEL,
  LOCATION_ID,
  LOCATION_LABEL,
} from "./constants";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import MultiSelectDropdown from "../../components/common/MultiSelectDropdown";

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
};

const dropdownFormatter = (key, selectedOption, valueKey) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{selectedOption[valueKey]}</span>
  </>
);

const MarketInsights = ({ dashboards, lookerFilter, embedURL }) => {
  const [category, setCategory] = useState(null);
  const [location, setLocation] = useState(null);

  const combinedFilters = useMemo(() => {
    return {
      ...lookerFilter,
      ...(category?.[CATEGORY_ID] && { category: category[CATEGORY_ID] }),
      ...(location?.[LOCATION_ID] && { location: location[LOCATION_ID] }),
    };
  }, [lookerFilter, category, location]);

  const [
    {
      data: { data: categoriesList = [] } = {},
      isLoading: isCategoriesListLoading,
    },
    {
      data: { data: locationsList = [] } = {},
      isLoading: isLocationsListLoading,
    },
  ] = useFetchCategoriesAndLocationsData(lookerFilter);

  useEffect(() => {
    if (!isCategoriesListLoading && categoriesList?.length) {
      setCategory(categoriesList[0]);
    }
  }, [isCategoriesListLoading]);

  useEffect(() => {
    if (!isLocationsListLoading && locationsList?.length) {
      setLocation(locationsList[0]);
    }
  }, [isLocationsListLoading]);

  return (
    <MarketInsightsContainer>
      <Title>{PAGE_TITLE}</Title>
      <FiltersContainer>
        {categoriesList.length && category && (
          <MultiSelectDropdown
            options={categoriesList}
            selected={category}
            idKey={CATEGORY_ID}
            valueKey={CATEGORY_LABEL}
            onChange={setCategory}
            title="Category"
            displayFormatterHtml={(selectedOption) =>
              dropdownFormatter("Category", selectedOption, CATEGORY_LABEL)
            }
            dropdownButtonStyle={MULTISELECT_DROPDOWN_BUTTON_STYLE}
            dropdownMenuStyle={MULTISELECT_DROPDOWN_MENU_STYLE}
            customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
          />
        )}
        {locationsList.length && location && (
          <MultiSelectDropdown
            options={locationsList}
            idKey={LOCATION_ID}
            valueKey={LOCATION_LABEL}
            selected={location}
            onChange={setLocation}
            title="Location"
            displayFormatterHtml={(selectedOption) =>
              dropdownFormatter("Location", selectedOption, CATEGORY_LABEL)
            }
            dropdownButtonStyle={MULTISELECT_DROPDOWN_BUTTON_STYLE}
            dropdownMenuStyle={MULTISELECT_DROPDOWN_MENU_STYLE}
            customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
          />
        )}
      </FiltersContainer>
      {!!embedURL && !!categoriesList?.length && !!locationsList?.length && (
        <EmbeddedDashboard
          dashboardId={dashboards?.marketInsights?.id}
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          localWidgetFilters={combinedFilters}
        />
      )}
    </MarketInsightsContainer>
  );
};

export default MarketInsights;
