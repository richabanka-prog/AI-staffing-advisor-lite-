import { GLOBAL_FILTER_KEYS } from "../../../../../constants/AppConstants";

// Manager "Recruiter orders" tables on the Workforce Planning sub-tab. Both share an
// identical request shape (server-side search + pagination + managerId) but resolve to
// different backend widgets and return different column sets, so they get separate
// builders. BE widget ids are used verbatim (the `_pre_prod` suffix is intentional).
export const REALLOCATION_TABLE_IDENTIFIER = "predictive_analytics_reallocation_table_pre_prod";
export const REDEPLOYMENT_TABLE_IDENTIFIER = "predictive_analytics_redeployment_table_pre_prod";

const buildFilterMap = ({
  filters,
  searchFilter,
  pageNumber,
  pageSize,
  managerId,
  recruiterId,
}) => {
  const globals = [...Object.values(GLOBAL_FILTER_KEYS)];
  const filterMap = globals.reduce((acc, key) => {
    if (filters?.[key]) acc[key] = filters[key];
    return acc;
  }, {});

  filterMap.searchFilter = searchFilter || "";
  filterMap.pageNumber = Number(pageNumber) || 1;
  filterMap.pageSize = Number(pageSize) || 10;
  if (managerId) filterMap.managerId = managerId;
  if (recruiterId) filterMap.recruiterId = recruiterId;

  return filterMap;
};

const makeBuilders = (identifier) => ({
  identifierKey: identifier,
  buildQueryKey: (args) => [identifier, buildFilterMap(args)],
  buildPayload: (args) => ({ filters: buildFilterMap(args) }),
});

export const REALLOCATION_TABLE_CONFIG = makeBuilders(REALLOCATION_TABLE_IDENTIFIER);
export const REDEPLOYMENT_TABLE_CONFIG = makeBuilders(REDEPLOYMENT_TABLE_IDENTIFIER);
