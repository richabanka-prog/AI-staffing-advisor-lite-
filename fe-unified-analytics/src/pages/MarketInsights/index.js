import React, { useEffect, useMemo, useState } from "react";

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
} from "./constants";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import MultiSelectDropdown from "../../components/common/MultiSelectDropdown";
import {
  DEVICE_SIZES_PX,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import Loader from "../../components/common/Loader";
import PremiumFeature from "../../components/common/PremiumFeature";
import SupplyDemandWidget from "../../widgets/MarketInsights/SupplyDemandWidget";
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
    <span>{selectedOptionLabel || ""}</span>
  </>
);

const MarketInsights = ({ dashboards, lookerFilter, embedURL }) => {
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
  } = lookerFilter || {};

  const combinedFilters = useMemo(() => {
    return {
      ...lookerFilter,
      ...(category && { category }),
      ...(location && { location }),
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
  ] = useFetchCategoriesAndLocationsData(
    {
      agencyId: agencyId || "",
      clientId: clientId || "",
    },
    category
  );

  useEffect(() => {
    if (!isCategoriesListLoading && categoriesList?.length) {
      setCategory(`${categoriesList?.[0]?.[CATEGORY_ID]}`);
    }
  }, [isCategoriesListLoading, categoriesList]);

  useEffect(() => {
    if (!isLocationsListLoading && locationsList?.length) {
      setLocation(`${locationsList?.[0]?.[LOCATION_ID]}`);
    }
  }, [isLocationsListLoading, locationsList]);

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
          onChange={setCategory}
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
          onChange={setLocation}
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

      <SupplyDemandWidget
        data={[
          {
              "supply_demand.month": {
                  "value": 1
              },
              "supply_demand.year": {
                  "value": 2024,
                  "rendered": "2024"
              },
              "supply_demand.supply_count": {
                  "value": 1202,
                  "rendered": "1,202",
                  "filterable_value": "1202.0"
              },
              "supply_demand.demand_count": {
                  "value": 301,
                  "filterable_value": "301.0"
              },
              "supply_difference": {
                  "rendered": "",
                  "value": null
              },
              "demand_difference": {
                  "rendered": "",
                  "value": null
              }
          },
          {
              "supply_demand.month": {
                  "value": 2
              },
              "supply_demand.year": {
                  "value": 2024,
                  "rendered": "2024"
              },
              "supply_demand.supply_count": {
                  "value": 1195,
                  "rendered": "1,195",
                  "filterable_value": "1195.0"
              },
              "supply_demand.demand_count": {
                  "value": 299,
                  "filterable_value": "299.0"
              },
              "supply_difference": {
                  "rendered": "0.58%",
                  "value": 0.005823627287853577
              },
              "demand_difference": {
                  "rendered": "0.66%",
                  "value": 0.006644518272425249
              }
          },
          {
              "supply_demand.month": {
                  "value": 3
              },
              "supply_demand.year": {
                  "value": 2024,
                  "rendered": "2024"
              },
              "supply_demand.supply_count": {
                  "value": 1185,
                  "rendered": "1,185",
                  "filterable_value": "1185.0"
              },
              "supply_demand.demand_count": {
                  "value": 311,
                  "filterable_value": "311.0"
              },
              "supply_difference": {
                  "rendered": "0.84%",
                  "value": 0.008368200836820083
              },
              "demand_difference": {
                  "rendered": "-4.01%",
                  "value": -0.04013377926421405
              }
          }
      ]}
        uiConfig={{
          width: 411,
        }}
        config={{
          showTitle: false,
          plotRatio: true,
          dateMonthTargetKey: "supply_demand.month",
          dateMonthValueKey: "value",
          dateYearTargetKey: "supply_demand.year",
          dateYearValueKey: "value",
          supplyTargetKey: "supply_demand.supply_count",
          supplyValueKey: "value",
          supplyRenderedKey: "rendered",
          demandTargetKey: "supply_demand.demand_count",
          demandValueKey: "value",
          demandRenderedKey: "rendered",
        }}
      />

      {!!embedURL && (
        <EmbeddedDashboard
          dashboardId={dashboards?.marketInsights?.id}
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          localWidgetFilters={combinedFilters}
        />
      )}
      {(isCategoriesListLoading || isLocationsListLoading || !embedURL) && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )}
    </MarketInsightsContainer>
  );
};

export default MarketInsights;
