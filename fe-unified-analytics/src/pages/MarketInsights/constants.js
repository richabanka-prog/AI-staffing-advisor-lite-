import { COMPETITOR_INSIGHTS_IDENTIFIERS, MARKET_INSIGHTS_IDENTIFIERS, PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";

export const CATEGORY_ID = "category_mapping.talent_profile_id";
export const CATEGORY_LABEL = "category_mapping.talent_profile_label";
export const LOCATION_ID = "location_mapping.location_id";
export const LOCATION_LABEL = "location_mapping.location_label";

export const CATEGORY_ID_COMPETITOR = "competitor_inbound_norm_jobs.category_id";
export const CATEGORY_LABEL_COMPETITOR = "competitor_inbound_norm_jobs.job_category_label";
export const LOCATION_ID_COMPETITOR = "competitor_inbound_norm_jobs.job_country_code";
export const LOCATION_LABEL_COMPETITOR = "competitor_inbound_norm_jobs.job_country";

export const SEARCH_PARAMS_KEYS = {
  CATEGORY_ID: "categoryId",
  LOCATION_ID: "locationId",
};

export const PAGE_TITLE = "Market Insights";

export const NEW_YORK_LOCATION_ID = "268";

export const MULTISELECT_DROPDOWN_MENU_STYLE = {
  marginTop: "0",
  zIndex: "3",
};

export const MULTISELECT_OPTIONS_CONTAINER_STYLE = {
  maxHeight: "10rem",
};

export const MULTISELECT_DROPDOWN_BUTTON_STYLE = {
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


export const TABS = [
  {
    ...PROGRAMMATIC_IDENTIFIERS,
    ...MARKET_INSIGHTS_IDENTIFIERS,
    label: "Overview",
    icon: "chart-in-box",
    activeIcon: "chart-in-box-blue",
  },
  {
    ...PROGRAMMATIC_IDENTIFIERS,
    ...COMPETITOR_INSIGHTS_IDENTIFIERS,
    label: "Competitor insights",
    title: "Market insights",
    icon: "profile-square",
    activeIcon: "profile-square-blue",
  }
]
