// Shared "+ Add filters" (local) dimension fields for the Orders sub-tab. These are the chip
// fields a user can add via AddFiltersButton (configs.js) that must reach EVERY Orders widget's
// payload + queryKey so adding/removing a chip actually refetches. They are spread into each Orders
// apiBuilder's ADDITIONAL_FILTERS alongside the metric filters (riskGroupLabel / fillProbabilityLabel
// / timeToFillLabel / orderPurpose) and the persona ids (managerId / recruiterId via translateIdFilters).
//
// Sent verbatim (globalKey === localKey) — same BE-key convention as the metric filters. The Team
// filters (managerIdFilter / recruiterIdFilter) are NOT here: translateIdFilters maps them to
// managerId / recruiterId before the payload is built, and those are listed in each builder.
//
// 🔴 Keep this list in sync with the local-filter `field`s in
// components/AddFiltersButton/configs.js (LOCATION_SECTION / SOURCE_SECTION / ORDER_DETAILS_*).
export const ORDERS_LOCAL_DIMENSION_FILTERS = [
  // Location
  { globalKey: "branch", localKey: "branch" },
  { globalKey: "state", localKey: "state" },
  { globalKey: "region", localKey: "region" },
  { globalKey: "city", localKey: "city" },
  { globalKey: "zip", localKey: "zip" },
  // Source
  { globalKey: "sourceType", localKey: "sourceType" },
  { globalKey: "sourceName", localKey: "sourceName" },
  // Order details
  { globalKey: "jobType", localKey: "jobType" },
  { globalKey: "jobCategory", localKey: "jobCategory" },
  { globalKey: "campaign", localKey: "campaign" },
  { globalKey: "jobGroup", localKey: "jobGroup" },
  { globalKey: "client", localKey: "client" },
  { globalKey: "costCenter", localKey: "costCenter" },
];
