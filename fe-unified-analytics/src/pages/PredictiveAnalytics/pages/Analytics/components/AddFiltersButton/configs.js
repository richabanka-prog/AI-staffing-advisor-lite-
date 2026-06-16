// Filter section configs per persona/tab combination.
//
// Each item declares:
//   - id: stable key within the section
//   - label: display string
//   - field: the localFilters key it writes to (matches BE filter key)
//   - optionsSource: "suggestions:<suggestion-key>" | "static:risk" | "static:fillProbability"
//                  | "static:timeToFill" | "managers" | "recruiters"
//   - hasSearch: show inline search box in the submenu

const fillProbabilityStatic = [
  "Extremely possible",
  "Highly possible",
  "Possible",
  "Slightly possible",
  "Doubtful",
];

const riskStatic = ["Very low risk", "Low risk", "Medium risk", "High risk", "Very high risk"];

const timeToFillStatic = ["1 Week", "2 Weeks", "1 Month", "2 Months", "More than 2 Months"];

const METRICS_SECTION = {
  id: "metrics",
  label: "Metrics",
  items: [
    {
      id: "fill_probability",
      label: "Fill probability",
      field: "fillProbabilityLabel",
      optionsSource: "static:fillProbability",
      staticOptions: fillProbabilityStatic,
    },
    {
      id: "time_to_fill",
      label: "Time to fill",
      field: "timeToFillLabel",
      optionsSource: "static:timeToFill",
      staticOptions: timeToFillStatic,
    },
    {
      id: "risk_level",
      label: "Risk level",
      field: "riskGroupLabel",
      optionsSource: "static:risk",
      staticOptions: riskStatic,
    },
  ],
};

// Reusable "Order Purpose" item — lives under the "Order details" section (it describes the
// order, not a performance metric). Static Sourcing/Hiring options; field maps to BE order_purpose.
const ORDER_PURPOSE_ITEM = {
  id: "order_purpose",
  label: "Order Purpose",
  field: "orderPurpose",
  optionsSource: "static:orderPurpose",
  staticOptions: [
    { value: "sourcing", label: "Sourcing" },
    { value: "hiring", label: "Hiring" },
  ],
};

const LOCATION_SECTION = {
  id: "location",
  label: "Location",
  items: [
    {
      id: "branch",
      label: "Branch",
      field: "branch",
      optionsSource: "suggestions:branch",
      hasSearch: true,
    },
    {
      id: "state",
      label: "State",
      field: "state",
      optionsSource: "suggestions:state",
      hasSearch: true,
    },
    // Region removed from local filters — it lives in the TOP global advanced-filter bar
    // (Client | Cost center | Region) which now works for all personas.
    {
      id: "city",
      label: "City",
      field: "city",
      optionsSource: "suggestions:city",
      hasSearch: true,
    },
    { id: "zip", label: "Zip", field: "zip", optionsSource: "suggestions:zip", hasSearch: true },
  ],
};

const SOURCE_SECTION = {
  id: "source",
  label: "Source",
  items: [
    {
      id: "source_type",
      label: "Source type",
      field: "sourceType",
      optionsSource: "static:sourceType",
      staticOptions: ["Sponsored", "Non sponsored"],
    },
    {
      id: "source_name",
      label: "Source name",
      field: "sourceName",
      optionsSource: "suggestions:sourceName",
      hasSearch: true,
    },
  ],
};

const ORDER_DETAILS_ORDERS_TAB = {
  id: "order_details",
  label: "Order details",
  items: [
    {
      id: "order_type",
      label: "Order type",
      field: "jobType",
      optionsSource: "suggestions:jobType",
      hasSearch: true,
    },
    {
      id: "order_category",
      label: "Order Category",
      field: "jobCategory",
      optionsSource: "suggestions:jobCategory",
      hasSearch: true,
    },
    {
      id: "campaign",
      label: "Campaign",
      field: "campaign",
      optionsSource: "suggestions:campaign",
      hasSearch: true,
    },
    {
      id: "order_group",
      label: "Order group",
      field: "jobGroup",
      optionsSource: "suggestions:jobGroup",
      hasSearch: true,
    },
    ORDER_PURPOSE_ITEM,
    // Client + Cost center removed from local filters — they live in the TOP global
    // advanced-filter bar (Client | Cost center | Region).
  ],
};

const ORDER_DETAILS_RECRUITER_VARIANT = {
  id: "order_details",
  label: "Order details",
  items: [
    {
      id: "order_type",
      label: "Order type",
      field: "jobType",
      optionsSource: "suggestions:jobType",
      hasSearch: true,
    },
    {
      id: "order_category",
      label: "Order Category",
      field: "jobCategory",
      optionsSource: "suggestions:jobCategory",
      hasSearch: true,
    },
    {
      id: "campaign",
      label: "Campaign",
      field: "campaign",
      optionsSource: "suggestions:campaign",
      hasSearch: true,
    },
    {
      id: "order_group",
      label: "Order group",
      field: "jobGroup",
      optionsSource: "suggestions:jobGroup",
      hasSearch: true,
    },
    ORDER_PURPOSE_ITEM,
    // Client + Cost center removed from local filters — they live in the TOP global
    // advanced-filter bar (Client | Cost center | Region).
  ],
};

const TEAM_TA_LEAD_ORDERS = {
  id: "team",
  label: "Team",
  items: [
    {
      id: "manager",
      label: "Manager",
      field: "managerIdFilter",
      optionsSource: "managers",
      hasSearch: true,
    },
    {
      id: "recruiter",
      label: "Recruiter",
      field: "recruiterIdFilter",
      optionsSource: "recruiters",
      hasSearch: true,
    },
  ],
};

const TEAM_TA_LEAD_RECRUITERS = {
  id: "team",
  label: "Team",
  items: [
    {
      id: "manager",
      label: "Manager",
      field: "managerIdFilter",
      optionsSource: "managers",
      hasSearch: true,
    },
  ],
};

const TEAM_MANAGER_WFP = {
  id: "team",
  label: "Team",
  items: [
    {
      id: "recruiter",
      label: "Recruiter",
      field: "recruiterIdFilter",
      optionsSource: "recruiters",
      hasSearch: true,
    },
  ],
};

// Manager Orders sub-tab: scope to one of the manager's recruiters. Same shape as the WFP
// recruiter filter (field recruiterIdFilter → translated to recruiterId by translateIdFilters);
// options come from filter_value_catalog "Recruiter Values" mapped via the persona recruiters list.
const TEAM_MANAGER_ORDERS = {
  id: "team",
  label: "Team",
  items: [
    {
      id: "recruiter",
      label: "Recruiter",
      field: "recruiterIdFilter",
      optionsSource: "recruiters",
      hasSearch: true,
    },
  ],
};

// Returns the section list for the given persona + tab, or null if no filter
// button should be shown (e.g. Manager Recruiters tab, Recruiter Benchmark tab).
export const getFilterSections = ({ persona, tab }) => {
  if (persona === "manager") {
    if (tab === "recruiters") return null;
    if (tab === "orders") {
      // Lite: remove TEAM_MANAGER_ORDERS (recruiter filter)
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_ORDERS_TAB, METRICS_SECTION];
    }
    if (tab === "programmatic-intelligence") {
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_ORDERS_TAB, METRICS_SECTION];
    }
    if (tab === "workforce-planning") {
      // Lite: remove TEAM_MANAGER_WFP (recruiter filter)
      return [METRICS_SECTION];
    }
  }
  if (persona === "ta_lead") {
    if (tab === "recruiters") {
      return [TEAM_TA_LEAD_RECRUITERS];
    }
    if (tab === "orders") {
      // Lite: remove TEAM_TA_LEAD_ORDERS (manager/recruiter filters)
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_ORDERS_TAB, METRICS_SECTION];
    }
    if (tab === "programmatic-intelligence") {
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_ORDERS_TAB, METRICS_SECTION];
    }
    if (tab === "workforce-planning") {
      // Lite: remove TEAM_TA_LEAD_ORDERS (manager/recruiter filters)
      return [METRICS_SECTION];
    }
  }
  if (persona === "recruiter") {
    if (tab === "recruiters") return null;
    if (tab === "orders") {
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_RECRUITER_VARIANT, METRICS_SECTION];
    }
    if (tab === "programmatic-intelligence") {
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_RECRUITER_VARIANT, METRICS_SECTION];
    }
    if (tab === "workforce-planning") {
      return [METRICS_SECTION];
    }
  }
  return null;
};
