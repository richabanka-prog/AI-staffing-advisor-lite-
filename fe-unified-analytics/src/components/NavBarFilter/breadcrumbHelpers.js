import {
  CAREER_SITE_IDENTIFIERS,
  CHATBOT_ANALYTICS_IDENTIFIERS,
  CRM_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
  PROGRAMMATIC_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
  OVERVIEW_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  REPORTS_IDENTIFIERS,
} from "../../constants/AppConstants";
import {
  CAREER_SITE_ROUTE_IDENTIFIER,
  CRM_ROUTE_IDENTIFIER,
  PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER,
  REPORTS_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { searchHierarchyAcrossProducts, searchHierarchyData } from "../../utils/searchHelpers";

export const getBreadcrumbText = ({ hierarchy, filters, product, views, location }) => {
  const results = searchHierarchyData(hierarchy, filters, product);
  const selection = {
    productFilterTitle: "",
    productFilterSelection: "",
  };
  if (!product?.productKey || !results) return selection;
  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey: {
      const resultsToShow = { ...results };
      if (resultsToShow?.name) {
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
      }
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else if (!!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) {
        selection.productFilterTitle =
          Object.values(resultsToShow?.name || {})
            ?.filter(Boolean)
            ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
        selection.productFilterSelection =
          resultsToShow?.name?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
          resultsToShow?.name?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
          results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
          "All clients";
      } else {
        selection.productFilterTitle = "Clients";
        selection.productFilterSelection =
          results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
      }
      break;
    }
    case REPORTS_IDENTIFIERS.productKey: {
      if (location.pathname.startsWith(`/${PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER}`)) {
        const resultsToShow = { ...results };
        if (resultsToShow?.name) {
          delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
          delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
        }
        if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
          const view = views?.find(
            (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
          )?.name;
          if (!!view) {
            selection.productFilterTitle =
              Object.values(resultsToShow?.name || {})
                ?.filter(Boolean)
                ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
            selection.productFilterSelection = view;
          }
        } else if (!!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection =
            resultsToShow?.name?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
            resultsToShow?.name?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
            results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
            "All clients";
        } else {
          selection.productFilterTitle = "Clients";
          selection.productFilterSelection =
            results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
        }
      } else if (
        location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CAREER_SITE_ROUTE_IDENTIFIER}`)
      ) {
        const resultsToShow = { ...results };
        if (resultsToShow?.name) {
          delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
          delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
        }
        if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
          const view = views?.find(
            (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
          )?.name;
          if (!!view) {
            selection.productFilterTitle =
              Object.values(resultsToShow?.name || {})
                ?.filter(Boolean)
                ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
            selection.productFilterSelection = view;
          }
        } else if (!!filters?.[GLOBAL_FILTER_KEYS.SITE_ID]) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = resultsToShow?.name?.[GLOBAL_FILTER_KEYS.SITE_ID];
        } else {
          selection.productFilterTitle = "Sites";
          selection.productFilterSelection =
            resultsToShow?.name?.[GLOBAL_FILTER_KEYS.SITE_ID] || "All sites";
        }
      } else if (
        location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CRM_ROUTE_IDENTIFIER}`)
      ) {
        if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
          const view = views?.find(
            (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
          )?.name;
          if (!!view) {
            selection.productFilterTitle =
              Object.values(results?.name || {})
                ?.filter(Boolean)
                ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
            selection.productFilterSelection = view;
          }
        } else {
          selection.productFilterTitle = "Saved views";
          selection.productFilterSelection = "No view selected";
        }
      } else if (
        location.pathname.startsWith(
          `/${REPORTS_ROUTE_IDENTIFIER}/${SOCIAL_ANALYTICS_ROUTE_IDENTIFIER}`
        )
      ) {
        const resultsToShow = { ...results };
        if (resultsToShow?.name) {
          delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
          delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
        }
        if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
          const view = views?.find(
            (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
          )?.name;
          if (!!view) {
            selection.productFilterTitle =
              Object.values(resultsToShow?.name || {})
                ?.filter(Boolean)
                ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
            selection.productFilterSelection = view;
          }
        } else if (!!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = resultsToShow?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
        } else {
          selection.productFilterTitle = "Clients";
          selection.productFilterSelection =
            resultsToShow?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
        }
      } else {
        selection.productFilterTitle = "Clients";
        selection.productFilterSelection =
          results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
      }
      break;
    }
    case CAREER_SITE_IDENTIFIERS.productKey: {
      const resultsToShow = { ...results };
      if (resultsToShow?.name) {
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
      }
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else if (!!filters?.[GLOBAL_FILTER_KEYS.SITE_ID]) {
        selection.productFilterTitle =
          Object.values(resultsToShow?.name || {})
            ?.filter(Boolean)
            ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
        selection.productFilterSelection = resultsToShow?.name?.[GLOBAL_FILTER_KEYS.SITE_ID];
      } else {
        selection.productFilterTitle = "Sites";
        selection.productFilterSelection =
          resultsToShow?.name?.[GLOBAL_FILTER_KEYS.SITE_ID] || "All sites";
      }
      break;
    }
    case CRM_IDENTIFIERS.productKey: {
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(results?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else {
        selection.productFilterTitle = "Saved views";
        selection.productFilterSelection = "No view selected";
      }
      break;
    }
    case OVERVIEW_IDENTIFIERS.productKey: {
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(results?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else {
        selection.productFilterTitle = "Saved views";
        selection.productFilterSelection = "No view selected";
      }
      break;
    }
    case JOB_SITE_IDENTIFIERS.productKey: {
      const resultsToShow = { ...results };
      if (resultsToShow?.name) {
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
      }
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else if (!!filters?.[GLOBAL_FILTER_KEYS.SITE_ID]) {
        selection.productFilterTitle =
          Object.values(resultsToShow?.name || {})
            ?.filter(Boolean)
            ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
        selection.productFilterSelection = resultsToShow?.name?.[GLOBAL_FILTER_KEYS.SITE_ID];
      } else {
        selection.productFilterTitle = "Sites";
        selection.productFilterSelection =
          resultsToShow?.name?.[GLOBAL_FILTER_KEYS.SITE_ID] || "All sites";
      }
      break;
    }
    case SOCIAL_ANALYTICS_IDENTIFIERS.productKey: {
      const resultsToShow = { ...results };
      if (resultsToShow?.name) {
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
      }
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else if (!!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) {
        selection.productFilterTitle =
          Object.values(resultsToShow?.name || {})
            ?.filter(Boolean)
            ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
        selection.productFilterSelection = resultsToShow?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
      } else {
        selection.productFilterTitle = "Clients";
        selection.productFilterSelection =
          resultsToShow?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
      }
      break;
    }
    case PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey: {
      const resultsToShow = { ...results };
      if (resultsToShow?.name) {
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
        delete resultsToShow.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
      }
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(resultsToShow?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else if (!!filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) {
        selection.productFilterTitle =
          Object.values(resultsToShow?.name || {})
            ?.filter(Boolean)
            ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
        selection.productFilterSelection =
          results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
      } else {
        selection.productFilterTitle = "Clients";
        selection.productFilterSelection =
          results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
      }
      break;
    }
    case CHATBOT_ANALYTICS_IDENTIFIERS.productKey: {
      if (!!filters?.[GLOBAL_FILTER_KEYS.FILTER_ID]) {
        const view = views?.find(
          (item) => item.filterId === filters[GLOBAL_FILTER_KEYS.FILTER_ID]
        )?.name;
        if (!!view) {
          selection.productFilterTitle =
            Object.values(results?.name || {})
              ?.filter(Boolean)
              ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
          selection.productFilterSelection = view;
        }
      } else {
        selection.productFilterTitle = "Saved views";
        selection.productFilterSelection = "No view selected";
      }
      break;
    }
    default: {
      selection.productFilterTitle = "Saved views";
      selection.productFilterSelection = "No view selected";
    }
  }
  return selection;
};

export const getSelectionText = (hierarchy, globalFilters, product, location) => {
  let filterDetails = searchHierarchyData(hierarchy, globalFilters, product);
  if (!filterDetails) {
    filterDetails = searchHierarchyAcrossProducts(hierarchy, globalFilters);
  }
  if (!filterDetails || !product) return "";

  const accountSelection =
    filterDetails?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
    filterDetails?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    "All accounts";
  let productSelection;

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey: {
      productSelection =
        filterDetails?.name?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
        filterDetails?.name?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
        filterDetails?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
        "All clients";
      break;
    }
    case REPORTS_IDENTIFIERS.productKey: {
      if (location.pathname.startsWith(`/${PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER}`)) {
        productSelection =
          filterDetails?.name?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
          filterDetails?.name?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
          filterDetails?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
          "All clients";
      }
      if (
        location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CAREER_SITE_ROUTE_IDENTIFIER}`)
      ) {
        productSelection = filterDetails?.name?.[GLOBAL_FILTER_KEYS.SITE_ID] || "All sites";
      }
      if (location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CRM_ROUTE_IDENTIFIER}`)) {
        productSelection = "";
      }
      if (
        location.pathname.startsWith(
          `/${REPORTS_ROUTE_IDENTIFIER}/${SOCIAL_ANALYTICS_ROUTE_IDENTIFIER}`
        )
      ) {
        productSelection = filterDetails?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "All clients";
      }
      break;
    }
    case CAREER_SITE_IDENTIFIERS.productKey:
      productSelection = filterDetails?.name?.[GLOBAL_FILTER_KEYS.SITE_ID] || "All sites";
      break;
    case CRM_IDENTIFIERS.productKey:
      productSelection = "";
      break;
    case OVERVIEW_IDENTIFIERS.productKey:
      productSelection = "";
      break;
    case JOB_SITE_IDENTIFIERS.productKey:
      productSelection = filterDetails?.name?.[GLOBAL_FILTER_KEYS.SITE_ID] || "All sites";
      break;
    case PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey:
      productSelection =
        filterDetails?.name?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
        filterDetails?.name?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
        filterDetails?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
        "All clients";
      break;
    default:
      productSelection = "";
  }
  return {
    accountSelection,
    productSelection,
  };
};
