// Filter section configs per persona/tab combination.
// Each section: { id, label, items: [{ id, label, hasSearch?, submenu? }] }
// `hasSearch` shows an inline search input in the section's panel (used for Team → Manager).
// `submenu` is an array of leaf option strings displayed when the user drills into the item.

const METRICS_SECTION = {
  id: "metrics",
  label: "Metrics",
  items: [
    {
      id: "fill_probability",
      label: "Fill probability",
      submenu: [
        "Extremely Possible",
        "Highly Possible",
        "Possible",
        "Slightly Possible",
        "Doubtful",
      ],
    },
    {
      id: "time_to_fill",
      label: "Time to fill",
      submenu: ["1 Week", "2 Weeks", "1 Month", "2 Months", "More than 2 Months"],
    },
    {
      id: "risk_level",
      label: "Risk level",
      submenu: ["Very low risk", "Low risk", "Medium risk", "High risk", "Very high risk"],
    },
  ],
};

const LOCATION_SECTION = {
  id: "location",
  label: "Location",
  items: [
    { id: "branch", label: "Branch" },
    { id: "state", label: "State" },
    { id: "location", label: "Location" },
    { id: "zip", label: "Zip" },
  ],
};

const SOURCE_SECTION = {
  id: "source",
  label: "Source",
  items: [{ id: "source_type", label: "Source type" }],
};

const ORDER_DETAILS_ORDERS_TAB = {
  id: "order_details",
  label: "Order details",
  items: [
    { id: "order_type", label: "Order type" },
    { id: "order_category", label: "Order Category" },
    { id: "campaign", label: "Campaign" },
    { id: "order_group", label: "Order group" },
    { id: "recruiter", label: "Recruiter" },
    { id: "state", label: "State" },
  ],
};

const ORDER_DETAILS_RECRUITER_VARIANT = {
  id: "order_details",
  label: "Order details",
  items: [
    { id: "order_type", label: "Order type" },
    { id: "order_category", label: "Order Category" },
    { id: "campaign", label: "Campaign" },
    { id: "order_group", label: "Order group" },
  ],
};

const TEAM_TA_LEAD_ORDERS = {
  id: "team",
  label: "Team",
  items: [
    { id: "manager", label: "Manager" },
    { id: "recruiter", label: "Recruiter" },
  ],
};

const TEAM_TA_LEAD_RECRUITERS = {
  id: "team",
  label: "Team",
  items: [
    {
      id: "manager",
      label: "Manager",
      hasSearch: true,
      // Stub manager list — wire to API in next step.
      submenu: ["Emma Wales", "Jamie Warner", "Jayson Walter", "Jared Hoff", "John Smith"],
    },
  ],
};

const TEAM_MANAGER_WFP = {
  id: "team",
  label: "Team",
  items: [{ id: "recruiter", label: "Recruiter" }],
};

// Returns the section list for the given persona + tab, or null if no filter
// button should be shown (e.g. Manager Recruiters tab, Recruiter Benchmark tab).
export const getFilterSections = ({ persona, tab }) => {
  if (persona === "manager") {
    if (tab === "recruiters") return null;
    if (tab === "orders") {
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_ORDERS_TAB, METRICS_SECTION];
    }
    if (tab === "workforce-planning") {
      return [TEAM_MANAGER_WFP, METRICS_SECTION];
    }
  }
  if (persona === "ta_lead") {
    if (tab === "recruiters") {
      return [TEAM_TA_LEAD_RECRUITERS];
    }
    if (tab === "orders") {
      return [
        LOCATION_SECTION,
        SOURCE_SECTION,
        ORDER_DETAILS_ORDERS_TAB,
        TEAM_TA_LEAD_ORDERS,
        METRICS_SECTION,
      ];
    }
    if (tab === "workforce-planning") {
      return [TEAM_TA_LEAD_ORDERS, METRICS_SECTION];
    }
  }
  if (persona === "recruiter") {
    if (tab === "recruiters") return null;
    if (tab === "orders") {
      return [LOCATION_SECTION, SOURCE_SECTION, ORDER_DETAILS_RECRUITER_VARIANT, METRICS_SECTION];
    }
    if (tab === "workforce-planning") {
      return [METRICS_SECTION];
    }
  }
  return null;
};
