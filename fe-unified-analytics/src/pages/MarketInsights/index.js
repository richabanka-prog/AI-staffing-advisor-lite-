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

const PAGE_TITLE = "Market Insights";

const dropdownFormatter = (key, value) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{value}</span>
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
        <Dropdown
          options={categoriesList}
          idKey={CATEGORY_ID}
          valueKey={CATEGORY_LABEL}
          selected={category}
          onChange={setCategory}
          displayFormatter={(value) => dropdownFormatter("Category", value)}
          customOptionsContainerStyle={{ width: "100%" }}
        />
        <Dropdown
          options={locationsList}
          idKey={LOCATION_ID}
          valueKey={LOCATION_LABEL}
          selected={location}
          onChange={setLocation}
          displayFormatter={(value) => dropdownFormatter("Location", value)}
          customOptionsContainerStyle={{ width: "100%" }}
        />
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
