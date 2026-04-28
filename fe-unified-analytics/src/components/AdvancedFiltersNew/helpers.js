import {
  EXPANSIONS_TYPES,
  PUBLISHER_TYPES,
  EXCHANGE_VISIBILITY_VALUES,
  GLOBAL_FILTER_KEYS,
  STATUS_TYPES,
} from "../../constants/AppConstants";
import { DEVICE_TYPES } from "../../constants/ReportsConstants";

export const toFilterString = (value) => String(value ?? "");

export const caseInsensitiveFilterKey = (value) => toFilterString(value).toLowerCase();

export const trimSearchQuery = (value) => String(value ?? "").trim();

export const HIERARCHY_FIELDS = ["Client name", "Campaign name", "Job group name"];

const getSuggestionsFromHierarchy = (
  hierarchy,
  filters,
  search,
  type = "campaign",
  selectedFilterValues = {}
) => {
  const results = [];
  const {
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId = "",
  } = filters || {};

  const normalize = (str) =>
    String(str ?? "")
      .toLocaleLowerCase()
      .trim();
  const selectedClients = (selectedFilterValues["Client name"] ?? []).map(normalize);
  const selectedCampaigns = (selectedFilterValues["Campaign name"] ?? []).map(normalize);
  const selectedJobGroups = (selectedFilterValues["Job group name"] ?? []).map(normalize);

  for (const account of hierarchy) {
    if (!!accountId && account.id !== accountId) continue;
    for (const subAccount of account.subAccounts) {
      if (!!subAccountId && subAccount.id !== subAccountId) continue;
      for (const client of subAccount.clients) {
        if (!!clientId && client.id !== clientId) continue;

        if (type.startsWith("client")) {
          if (selectedCampaigns.length > 0) {
            const hasMatch = client.campaigns?.some((c) =>
              selectedCampaigns.includes(normalize(c.name))
            );
            if (!hasMatch) continue;
          }
          if (selectedJobGroups.length > 0) {
            const hasMatch = client.campaigns?.some((c) =>
              c.jobGroups?.some((jg) => selectedJobGroups.includes(normalize(jg.name)))
            );
            if (!hasMatch) continue;
          }
          if (!search || search.trim() === "") {
            results.push(client);
            continue;
          }
          if (client.name?.toLocaleLowerCase().includes(search.toLocaleLowerCase())) {
            results.push(client);
          }
          continue;
        }

        if (selectedClients.length > 0 && !selectedClients.includes(normalize(client.name))) {
          continue;
        }

        for (const campaign of client.campaigns) {
          if (type.startsWith("campaign")) {
            if (selectedJobGroups.length > 0) {
              const hasMatch = campaign.jobGroups?.some((jg) =>
                selectedJobGroups.includes(normalize(jg.name))
              );
              if (!hasMatch) continue;
            }
            if (!search || search.trim() === "") {
              results.push(campaign);
              continue;
            }
            if (campaign.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())) {
              results.push(campaign);
            }
          }
          if (type.startsWith("job")) {
            if (
              selectedCampaigns.length > 0 &&
              !selectedCampaigns.includes(normalize(campaign.name))
            ) {
              continue;
            }
            for (const jobGroup of campaign.jobGroups) {
              if (!search || search.trim() === "") {
                results.push(jobGroup);
                continue;
              }
              if (jobGroup.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())) {
                results.push(jobGroup);
              }
            }
          }
        }
      }
    }
  }
  return results;
};

export async function getSuggestions({
  globalFilters,
  currentFilter,
  search,
  hierarchyData,
  publishers,
  product,
  selectedFilterValues,
}) {
  const hierarchy = hierarchyData?.[product?.productKey];
  const params = globalFilters;
  if (HIERARCHY_FIELDS.includes(currentFilter.name)) {
    const sugs = getSuggestionsFromHierarchy(
      hierarchy,
      params,
      search,
      currentFilter.name.toLocaleLowerCase(),
      selectedFilterValues
    );
    return sugs.map((item) => item.name);
  }
  if (currentFilter.name.toLocaleLowerCase() === "publisher name") {
    return publishers.filter((item) =>
      item.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    );
  }
  if (currentFilter.name === "Device Type") {
    return DEVICE_TYPES.filter((item) =>
      item.toLocaleLowerCase().includes(search.toLocaleLowerCase())
    );
  }
}

export const buildParams = (globalFilters) => {
  const params = globalFilters;
  if (!Object.entries(params || {})?.length) return null;

  const exchangeVisibility = params[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY];
  const payload = {
    ...(params[GLOBAL_FILTER_KEYS.ACCOUNT_ID] && {
      accountIds: params[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    }),
    ...(params[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] && {
      subAccountIds: params[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
    }),
    ...(params[GLOBAL_FILTER_KEYS.CLIENT_ID] && {
      clientIds: params[GLOBAL_FILTER_KEYS.CLIENT_ID],
    }),
    exchangeEnabled: !!(exchangeVisibility === EXCHANGE_VISIBILITY_VALUES.OPEN),
  };
  return payload;
};

export const buildJobFilterPayload = (globalFilters, currentFilter, search) => {
  const params = globalFilters;
  if (!params[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
  const filterKey = currentFilter?.mojoKey || currentFilter?.name || "";
  if (!String(filterKey).trim()) return null;
  const payload = {
    clientId: params[GLOBAL_FILTER_KEYS.CLIENT_ID],
    query: `${filterKey}:${search}`,
  };
  return payload;
};

export const MULTISELECT_FILTERS = [
  {
    name: "Status",
    placeholder: "Search status",
    options: STATUS_TYPES,
  },
  {
    name: "Publisher type",
    placeholder: "Search publishers",
    options: PUBLISHER_TYPES,
  },
  {
    name: "Expansion status",
    placeholder: "Search expansions",
    options: EXPANSIONS_TYPES,
  },
];

export const EXTENDED_FILTERS = [{ title: "is" }, { title: "is not" }];

const PANEL_WIDTH_REM = 36;
const VIEWPORT_PADDING_PX = 16;

export const isJobFilter = (currentFilter) => {
  if (!currentFilter?.name) return false;
  if (HIERARCHY_FIELDS.includes(currentFilter.name)) return false;
  if (currentFilter.name.toLocaleLowerCase() === "publisher name") return false;
  if (currentFilter.name === "Device Type") return false;
  return true;
};

export const getPanelPosition = (containerRef, clickedLabelIndex) => {
  const nodes = containerRef.current?.childNodes;
  if (!nodes?.length || clickedLabelIndex >= nodes.length) return { left: 0 };
  const node = nodes[clickedLabelIndex];
  const baseLeft = node?.offsetLeft ?? 0;

  const container = containerRef.current;
  if (!container) return { left: baseLeft };

  const containerRect = container.getBoundingClientRect();
  const remInPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const panelWidthPx = PANEL_WIDTH_REM * remInPx;
  const panelRightOnScreen = containerRect.left + baseLeft + panelWidthPx;

  if (panelRightOnScreen > window.innerWidth - VIEWPORT_PADDING_PX) {
    const adjustedLeft =
      window.innerWidth - VIEWPORT_PADDING_PX - panelWidthPx - containerRect.left;
    return { left: Math.max(0, adjustedLeft) };
  }

  return { left: baseLeft };
};
