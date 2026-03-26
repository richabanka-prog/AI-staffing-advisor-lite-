import {
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  GLOBAL_FILTER_KEYS,
  PROGRAMMATIC_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
  OVERVIEW_IDENTIFIERS,
  REPORTS_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
} from "../../constants/AppConstants";
import {
  CAREER_SITE_ROUTE_IDENTIFIER,
  PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER,
  REPORTS_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { REPORTS_TABS } from "../../constants/ReportsConstants";
import { alert } from "../common/Toast";

const getFiltersForView = (payload, searchParams) => {
  const filters = payload?.filters;
  switch (payload.product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
        [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: filters?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] || "",
        [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: filters?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] && {
          [GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY]: filters[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY],
        }),
      };
      return params;
    }
    case REPORTS_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
      };
      if (window.location.pathname.startsWith(`/${PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER}`)) {
        params[GLOBAL_FILTER_KEYS.CLIENT_ID] = filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "";
        params[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] = filters?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] || "";
        params[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] = filters?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] || "";
        params[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] =
          filters?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] || "";
      } else if (
        window.location.pathname.startsWith(
          `/${REPORTS_ROUTE_IDENTIFIER}/${CAREER_SITE_ROUTE_IDENTIFIER}`
        )
      ) {
        params[GLOBAL_FILTER_KEYS.SITE_ID] = filters?.[GLOBAL_FILTER_KEYS.SITE_ID] || "";
      } else if (
        window.location.pathname.startsWith(
          `/${REPORTS_ROUTE_IDENTIFIER}/${SOCIAL_ANALYTICS_ROUTE_IDENTIFIER}`
        )
      ) {
        params[GLOBAL_FILTER_KEYS.CLIENT_ID] = filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "";
      }
      return params;
    }
    case CAREER_SITE_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
        [GLOBAL_FILTER_KEYS.SITE_ID]: filters?.[GLOBAL_FILTER_KEYS.SITE_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
      };
      return params;
    }
    case CRM_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
      };
      return params;
    }
    case OVERVIEW_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
      };
      return params;
    }
    case JOB_SITE_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: filters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
        [GLOBAL_FILTER_KEYS.SITE_ID]: filters?.[GLOBAL_FILTER_KEYS.SITE_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
      };
      return params;
    }
    case SOCIAL_ANALYTICS_IDENTIFIERS.productKey: {
      const params = {
        ...Object.fromEntries([...searchParams]),
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
        ...(!!payload?.filterId && { [GLOBAL_FILTER_KEYS.FILTER_ID]: payload?.filterId }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] && {
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: filters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        }),
        ...(!!filters?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] && {
          [GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY]: filters[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY],
        }),
      };
      return params;
    }
  }
};

const getRoute = (payload) => {
  const report = REPORTS_TABS.find((item) =>
    payload?.reportConfigs?.name?.startsWith(item.identifier)
  );
  if (!!report) return report.route;
  return payload.product.route;
};

export const filterApiUtil = async ({
  option,
  searchParams,
  payload,
  editFilter,
  deleteFilter,
  navigate,
  setSearchParams,
}) => {
  switch (option) {
    case "select":
      const params = getFiltersForView(payload, searchParams);
      if (!!payload?.productId) {
        const pathname = getRoute(payload);
        navigate({
          pathname,
          search: new URLSearchParams(params).toString(),
        });
      } else {
        setSearchParams(params);
      }
      break;

    case "edit":
      try {
        const { product, ...rest } = payload;
        await editFilter({
          filterId: payload.filterId,
          payload: {
            ...rest,
          },
        });
        alert("View updated successfully");
      } catch (error) {
        const { message } = error;
        console.error("Error when editing view", message);
        alert("Error in editing view", "error");
      }
      break;
    case "delete":
      try {
        const productId = payload.product.productKey;
        await deleteFilter({
          filterId: payload.filterId,
          productId,
        });
        const params = Object.fromEntries([...searchParams]);
        if (payload.filterId === params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
          delete params[GLOBAL_FILTER_KEYS.FILTER_ID];
          setSearchParams(params);
        }
        alert("View deleted successfully");
      } catch (error) {
        const { message } = error;
        console.error("Error when deleting view", message);
        alert("Error in deleting view", "error");
      }
      break;

    default:
  }
};
