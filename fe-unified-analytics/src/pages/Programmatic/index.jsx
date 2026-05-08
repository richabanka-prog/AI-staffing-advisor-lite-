import { useEffect, useMemo, useState, useRef } from "react";
import { Routes, Route, useSearchParams, useLocation, useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { differenceInDays, isAfter, isSameDay, startOfMonth, subDays, subMonths } from "date-fns";

import { ProgrammaticContainer, ContentContainer, EmptyContainer } from "./styles";

import Subheader from "../../components/common/Subheader";
import EntityCountSummaryData from "../../components/EntityCountSummaryData";
import AdvancedFiltersNew from "../../components/AdvancedFiltersNew";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import Loader from "../../components/common/Loader";
import Upgrade from "../Upgrade";
import DetailedInsightsAPI from "../../components/common/DetailedInsightsAPI";
import ProgrammaticAPI from "../ProgrammaticAPI";
import JobQuality from "../JobQuality";
import JobCompensation from "../JobCompensation";
import CustomDashboards from "../CustomDashboards";
import CopilotPromo from "../../components/CopilotPromo";
import HiringAnalytics from "../HiringAnalytics";
import PublisherAnalytics from "../PublisherAnalytics";
import CopilotPrompts from "../../components/common/CopilotPrompts";

import {
  GLOBAL_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  PROGRAMMATIC_IDENTIFIERS,
  LOCAL_STORAGE_KEYS,
  DEFAULT_COUNTRY_MAP_AMAZON,
  COMMON_GLOBAL_FILTERS,
} from "../../constants/AppConstants";
import { parseFilterExpressions, toFilterExpression } from "../../utils/helpers";
import { hasFiltersChangedInSavedFilter } from "../helpers";
import Mixpanel from "../../services/MixPanel";
import {
  buildAdvancedFilterOptions,
  buildEntityCountSummaryPayload,
  getAdvancedFiltersFromFilters,
  getWidgetLocalFilters,
  searchHierarchyForPerformance,
} from "./helpers";
import { useFetchEntityCountSummary } from "../../api/programmatic";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import {
  getSelectedEntityName,
  searchHierarchyAcrossProducts,
  searchHierarchyData,
} from "../../utils/searchHelpers";
import { getItemFromLocalStorage, setItemInLocalStorage } from "../../helpers/localStorageHelpers";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { getConfig } from "../../components/common/DetailedInsightsAPI/helpers";
import { useFetchCIFFields } from "../../api/reports";
import {
  CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER,
  HIRING_ANALYTICS_ROUTE_IDENTIFIER,
  JOB_COMPENSATION_ROUTE_IDENTIFIER,
  JOB_PERFORMANCE_REPORT_ROUTE,
  JOB_QUALITY_ROUTE_IDENTIFIER,
  PROGRAMMATIC_ROUTE,
  PUBLISHER_ANALYTICS_ROUTE_IDENTIFIER,
  REPORTS_ROUTE,
} from "../../constants/AppRoutes";
import { PERMISSIONS } from "../../constants/Permissions";

export const Programmatic = ({ onCopilotOpen, onCopilotQuery }) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { hierarchy, views, products, weekStart, permissions } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      views: state.views,
      products: state.products,
      weekStart: state.weekStart,
      permissions: state.permissions,
    }))
  );

  const { globalFilters, viewMode, setViewMode } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      viewMode: state.viewMode,
      setViewMode: state.setViewMode,
    }))
  );

  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [localFilters, setLocalFilters] = useState(null);
  const [detailedInsightsDb, setDetailedInsightsDb] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false);
  const [isCopilotPromoOpen, toggleCopilotPromo] = useState(false);
  const prevFilters = useRef(null);

  const { data: { data: entityCountSummary } = {} } = useFetchEntityCountSummary(
    buildEntityCountSummaryPayload(globalFilters)
  );

  const { data: { data: { fields: cifFields } = {} } = {} } = useFetchCIFFields(
    globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]
  );

  const showPublisherFilter = useMemo(() => {
    return !!permissions?.includes(PERMISSIONS.PUBLISHER_READ);
  }, [permissions]);

  const canShowHeaderContent = useMemo(() => {
    return location?.pathname === PROGRAMMATIC_ROUTE;
  }, [location?.pathname]);

  const advancedFilterOptions = useMemo(() => {
    return buildAdvancedFilterOptions({
      globalFilters,
      publisherFilter: showPublisherFilter,
      cifFields,
    });
  }, [showPublisherFilter, cifFields, globalFilters]);

  const combinedFilters = useMemo(() => {
    const email = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);
    const defaultCountry = (() => {
      const country = DEFAULT_COUNTRY_MAP_AMAZON.find((item) => item.email === email);
      return country?.defaultCountry || "";
    })();
    let [useOldNewTable, overviewUseOldNewTable, periodOverPeriodUseOldNewTable] = [
      "OLD",
      "OLD",
      "OLD",
    ];
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE];
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
      const dataStartMonth = startOfMonth(threeMonthsAgo);
      const endDateStr = date.split(" to ")[1].split(" ")?.[0] || "";
      const endDate = parseDateToCurrentTimezone(endDateStr);
      const diff = differenceInDays(endDate, startDate) || 1;
      const overviewStartDate = subDays(startDate, diff);
      if (
        isSameDay(overviewStartDate, dataStartMonth) ||
        isAfter(overviewStartDate, dataStartMonth)
      ) {
        overviewUseOldNewTable = "NEW";
        periodOverPeriodUseOldNewTable = "NEW";
      }
    }

    if (!advancedFilters.length)
      return {
        ...globalFilters,
        weekStartDay: String(weekStart),
        defaultCountry,
        useOldNewTable,
        overviewUseOldNewTable,
        periodOverPeriodUseOldNewTable,
        periodSelection: "pp",
        ...localFilters,
      };
    const combined = advancedFilters
      .map((item) => ({
        ...item,
        ...advancedFilterOptions.find((i) => i.name === item.key),
      }))
      .reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );
    return {
      ...globalFilters,
      ...combined,
      weekStartDay: String(weekStart),
      defaultCountry,
      useOldNewTable,
      overviewUseOldNewTable,
      periodOverPeriodUseOldNewTable,
      periodSelection: "pp",
      ...localFilters,
    };
  }, [globalFilters, advancedFilters, advancedFilterOptions, weekStart, localFilters]);

  const handleFilterSelection = (filters) => {
    setAdvancedFilters(filters);
    setViewMode("update");
    Mixpanel.trackEvent("Advance filter change", {
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: PROGRAMMATIC_IDENTIFIERS.label,
      [MIXPANEL_ATTRIBUTES_KEY.FILTERS]: filters,
    });
  };

  const handleGlobalFilterChange = (filters) => {
    const details = searchHierarchyForPerformance({
      filters,
      hierarchy: hierarchy[PROGRAMMATIC_IDENTIFIERS.productKey],
    });
    const params = Object.fromEntries([...searchParams]);
    if (!!details) {
      if (!!filters?.type && filters?.type === "View jobs") {
        const filters = {
          ...params,
          ...details,
        };
        navigate({
          pathname: `${REPORTS_ROUTE}/${JOB_PERFORMANCE_REPORT_ROUTE}`,
          search: `?${new URLSearchParams(filters).toString()}`,
        });
        return;
      }

      setSearchParams({
        ...params,
        ...details,
      });
    }
  };

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId,
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId,
        [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
        [GLOBAL_FILTER_KEYS.FILTER_ID]: filterId,
      } = globalFilters;
      let doesFilterHaveAdvancedFilters = false;
      if (!!filterId) {
        const advancedFilters = getAdvancedFiltersFromFilters(filterId, views);
        if (!!advancedFilters?.length) {
          doesFilterHaveAdvancedFilters = true;
        }
      }
      const prev = prevFilters.current;
      const shouldClear = doesFilterHaveAdvancedFilters
        ? false
        : accountId !== prev?.accountId ||
          subAccountId !== prev?.subAccountId ||
          clientId !== prev?.clientId ||
          campaignId !== prev?.campaignId ||
          jobGroupId !== prev?.jobgroupId;
      if (shouldClear) {
        setAdvancedFilters([]);
      }
      prevFilters.current = globalFilters;
    }
  }, [globalFilters, views, setAdvancedFilters]);

  useEffect(() => {
    if (detailedInsightsDb) {
      toggleDetailedInsights(true);
    }
  }, [detailedInsightsDb]);

  useEffect(() => {
    return () => {
      setDetailedInsightsDb(null);
      toggleDetailedInsights(false);
    };
  }, []);

  useEffect(() => {
    if (!!globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] && !!hierarchy) {
      const selectionText = searchHierarchyData(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS);
      Mixpanel.trackEvent("Analytics Screen Opened", {
        [MIXPANEL_ATTRIBUTES_KEY.ACCOUNT_NAME]:
          selectionText?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [MIXPANEL_ATTRIBUTES_KEY.SUB_ACCOUNT_NAME]:
          selectionText?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
        [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]:
          selectionText?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
      });
    }
  }, [globalFilters, hierarchy]);

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    const filterId = params[GLOBAL_FILTER_KEYS.FILTER_ID];
    if (!!filterId && !!views?.length) {
      const advancedFilters = getAdvancedFiltersFromFilters(filterId, views);
      if (!!advancedFilters?.length) {
        const parsed = advancedFilters
          .map((item) => toFilterExpression(item, advancedFilterOptions))
          .filter(Boolean);
        setAdvancedFilters(parsed);
      }
      const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(
        params[GLOBAL_FILTER_KEYS.FILTER_ID],
        views,
        params
      );
      if (hasGlobalFiltersChanged) {
        setAdvancedFilters([]);
      }
    }
  }, [searchParams, views, advancedFilterOptions]);

  useEffect(() => {
    if (!!globalFilters) {
      setLocalFilters((lf) => {
        const localFilters = getWidgetLocalFilters(globalFilters);
        if (!lf) return localFilters;
        return {
          ...lf,
          ...localFilters,
        };
      });
    }
  }, [globalFilters]);

  useEffect(() => {
    const canShowCopilotPromo = (() => {
      const seenCopilotPromo =
        JSON.parse(getItemFromLocalStorage(LOCAL_STORAGE_KEYS.SEEN_COPILOT_PROMO) || "{}") || {};
      return !Object.keys(seenCopilotPromo)?.length || !seenCopilotPromo.seen;
    })();
    if (canShowCopilotPromo) {
      toggleCopilotPromo(true);
    }
  }, [JSON.stringify(permissions)]);

  const detailedInsightsTitle = (() => {
    if (!detailedInsightsDb) return "";
    const config = getConfig(detailedInsightsDb);
    return config?.title || "";
  })();

  const canShowCopilotPromopts = (() => {
    if (!hierarchy) return false;
    if (
      location?.pathname === PROGRAMMATIC_ROUTE &&
      !!globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]
    )
      return true;
    return false;
  })();

  const isLoading =
    !products?.length || !hierarchy || !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID];

  const isLocked =
    !products?.length ||
    !hierarchy ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find((item) => item.productKey === PROGRAMMATIC_IDENTIFIERS.productKey) ||
    !hierarchy?.[PROGRAMMATIC_IDENTIFIERS.productKey]?.find(
      (item) => item?.id === globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
    );

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters);
    const entity =
      results?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      results?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
      "";
    return <Upgrade entity={entity} {...PROGRAMMATIC_IDENTIFIERS.unlockDetails} />;
  }

  return (
    <ProgrammaticContainer>
      {canShowHeaderContent && <EntityCountSummaryData entityCountData={entityCountSummary} />}
      <ContentContainer canShowHeaderContent={canShowHeaderContent}>
        {canShowHeaderContent && (
          <Subheader
            title={PROGRAMMATIC_IDENTIFIERS.label}
            entity={getSelectedEntityName(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS).name}
            entityType={
              getSelectedEntityName(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS).type
            }
            advancedFilters={advancedFilters}
            advancedFilterOptions={advancedFilterOptions}
            filtersDisabled={isDbLoading}
            filters={combinedFilters}
            showAdvancedFiltersInForm={true}
          />
        )}
        {!!canShowCopilotPromopts && <CopilotPrompts onPromptClick={onCopilotQuery} />}
        {canShowHeaderContent && (
          <AdvancedFiltersNew
            filters={advancedFilterOptions}
            onChange={handleFilterSelection}
            value={advancedFilters}
            className="AdvancedFilters_Main"
            disabled={isDbLoading}
          />
        )}
        {!isLoading && (
          <Routes>
            <Route path={JOB_QUALITY_ROUTE_IDENTIFIER} element={<JobQuality />} />
            <Route path={JOB_COMPENSATION_ROUTE_IDENTIFIER} element={<JobCompensation />} />
            <Route
              path={`${CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER}/:dashboardId`}
              element={<CustomDashboards />}
            />
            <Route path={HIRING_ANALYTICS_ROUTE_IDENTIFIER} element={<HiringAnalytics />} />
            <Route path={PUBLISHER_ANALYTICS_ROUTE_IDENTIFIER} element={<PublisherAnalytics />} />
            <Route
              path="/"
              exact
              element={
                <ProgrammaticAPI
                  filters={combinedFilters}
                  advancedFilterOptions={advancedFilterOptions}
                  onDetailedInsights={(db) => {
                    setDetailedInsightsDb(db);
                    toggleDetailedInsights(true);
                  }}
                  onFiltersChange={(opt) => {
                    setLocalFilters((lf) => ({ ...lf, ...opt }));
                  }}
                  onGlobalFilterChange={handleGlobalFilterChange}
                  setDbDetails={() => {}}
                />
              }
            />
          </Routes>
        )}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
      </ContentContainer>
      {isDetailedInsightsOpen && (
        <Modal onClose={() => toggleDetailedInsights(false)}>
          <Dialog title={detailedInsightsTitle} onClose={() => toggleDetailedInsights(false)}>
            <DetailedInsightsAPI
              filters={combinedFilters}
              dashboardId={detailedInsightsDb}
              advancedFilterOptions={advancedFilterOptions}
            />
          </Dialog>
        </Modal>
      )}
      {!isLoading && isCopilotPromoOpen && (
        <Modal className="CopilotPromo" position="center">
          <CopilotPromo
            onAskCopilot={() => {
              toggleCopilotPromo(false);
              onCopilotOpen();
              setItemInLocalStorage(
                LOCAL_STORAGE_KEYS.SEEN_COPILOT_PROMO,
                JSON.stringify({ seen: true })
              );
            }}
            onClose={() => {
              toggleCopilotPromo(false);
              const seen =
                JSON.parse(
                  getItemFromLocalStorage(LOCAL_STORAGE_KEYS.SEEN_COPILOT_PROMO) || "{}"
                ) || {};
              if (!seen.seen) {
                if (seen.count === 1) {
                  setItemInLocalStorage(
                    LOCAL_STORAGE_KEYS.SEEN_COPILOT_PROMO,
                    JSON.stringify({ seen: true })
                  );
                } else if (!seen.count) {
                  setItemInLocalStorage(
                    LOCAL_STORAGE_KEYS.SEEN_COPILOT_PROMO,
                    JSON.stringify({ seen: false, count: 1 })
                  );
                }
              }
            }}
          />
        </Modal>
      )}
    </ProgrammaticContainer>
  );
};

export default Programmatic;
