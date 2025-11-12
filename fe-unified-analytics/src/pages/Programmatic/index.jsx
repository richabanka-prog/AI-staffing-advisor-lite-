import {
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";
import { Routes, Route, useSearchParams, useLocation } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import {
  differenceInDays,
  isAfter,
  isSameDay,
  startOfMonth,
  subDays,
  subMonths
} from "date-fns";

import {
  ProgrammaticContainer,
  ContentContainer,
  EmptyContainer
} from "./styles";

import Subheader from "../../components/common/Subheader";
import EntityCountSummaryData from "../../components/EntityCountSummaryData";
import AdvancedFilters from "../../components/AdvancedFilters";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import JobLevelBreakdown from "../../components/JobLevelBreakdown";
import Loader from "../../components/common/Loader";
import Upgrade from "../Upgrade";
import DetailedInsightsFigmaEmbed from "../../components/SalesDemo/DetailedInsightsFigmaEmbed";
import DetailedInsightsAPI from "../../components/common/DetailedInsightsAPI";
import ProgrammaticAPI from "../ProgrammaticAPI";
import JobQuality from "../JobQuality";
import JobCompensation from "../JobCompensation";
import CustomDashboards from "../CustomDashboards";
import CopilotPromo from "../CopilotPromo";

import {
  DEVICE_SIZES_PX,
  HOME_DASHBOARD_VIEW,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  EXCHANGE_VISIBILITY,
  PROGRAMMATIC_IDENTIFIERS,
  EMAIL_LS_KEY,
  DEFAULT_COUNTRY_MAP_AMAZON,
  COMMON_GLOBAL_FILTERS,
  SEEN_COPILOT_PROMO_LS_KEY,
} from "../../constants/AppConstants";
import { parseFilterExpressions, toFilterExpression } from "../../utils/helpers";
import { hasFiltersChangedInSavedFilter } from "../../components/MainApp/helpers"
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
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";
import { getItemFromLocalStorage, setItemInLocalStorage } from "../../helpers/commonHelper";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { getConfig } from "../../components/common/DetailedInsightsAPI/helpers";
import { useFetchCIFFields } from "../../api/reports";
import {
  CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER,
  JOB_COMPENSATION_ROUTE_IDENTIFIER,
  JOB_QUALITY_ROUTE_IDENTIFIER,
  PROGRAMMATIC_ROUTE,
} from "../../constants/AppRoutes";

export const Programmatic = ({
  // advancedFilters,
  // advancedFilterOptions,
  // setAdvancedFilters,
  // isCurrentDashboardUADashboard = true,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const {
    hierarchy,
    views,
    products,
    weekStart,
    metadata
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      views: state.views,
      products: state.products,
      weekStart: state.weekStart,
      metadata: state.metadata
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [advancedFilters, setAdvancedFilters] = useState([])
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [isJobBreakdownOpen, toggleJobBreakdown] = useState(false);
  const [localFilters, setLocalFilters] = useState(null)
  const [detailedInsightsDb, setDetailedInsightsDb] = useState(null)
  const [jobGroupDetails, setJobGroupDetails] = useState(null)
  const [isDbLoading, toggleDbLoading] = useState(false);
  const [isCopilotPromoOpen, toggleCopilotPromo] = useState(false);
  const prevFilters = useRef(null);

  const {
    data: { data: entityCountSummary } = {},
  } = useFetchEntityCountSummary(buildEntityCountSummaryPayload(globalFilters))

  const { data: { data: { fields: cifFields } = {} } = {} } = useFetchCIFFields(
    globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]
  );

  const canShowHeaderContent = useMemo(() => {
    return location?.pathname === PROGRAMMATIC_ROUTE
  }, [location?.pathname])

  const advancedFilterOptions = useMemo(() => {
    return buildAdvancedFilterOptions({
      globalFilters,
      publisherFilter: metadata?.showPublisherFilter,
      cifFields
    })
  }, [metadata?.showPublisherFilter, cifFields, globalFilters])

  const combinedFilters = useMemo(() => {
    const email = getItemFromLocalStorage(EMAIL_LS_KEY)
    const defaultCountry = (() => {
      const country = DEFAULT_COUNTRY_MAP_AMAZON.find(item => item.email === email)
      return country?.defaultCountry || ""
    })()
    let [useOldNewTable, overviewUseOldNewTable, periodOverPeriodUseOldNewTable] = ["OLD", "OLD", "OLD"]
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
      const dataStartMonth = startOfMonth(threeMonthsAgo)
      const endDateStr = date.split(" to ")[1].split(" ")?.[0] || ""
      const endDate = parseDateToCurrentTimezone(endDateStr)
      const diff = differenceInDays(endDate, startDate) || 1
      const overviewStartDate = subDays(startDate, diff)
      if (isSameDay(overviewStartDate, dataStartMonth) || isAfter(overviewStartDate, dataStartMonth)) {
        overviewUseOldNewTable = "NEW"
        periodOverPeriodUseOldNewTable = "NEW"
      }
    }

    if (!advancedFilters.length) return {
      ...globalFilters,
      weekStartDay: String(weekStart),
      defaultCountry,
      useOldNewTable,
      overviewUseOldNewTable,
      periodOverPeriodUseOldNewTable,
      periodSelection: "pp",
      ...localFilters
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
      ...localFilters
    };
  }, [globalFilters, advancedFilters, advancedFilterOptions, weekStart, localFilters]);

  const salesDemoDashboards = useMemo(() => {
    if (!metadata?.isDemoDashboard) return []
    const dbs = Object.entries(metadata?.detailedInsightsFigmaLinks).map(([key, value]) => ({
      title: key,
      iframeSrc: value
    }))
    return dbs
  }, [metadata])

  const handleFilterSelection = (filters) => {
    setAdvancedFilters(filters);
    onTrackMixPanelEvent(
      "Advance filter change",
      {
        "Screen name": "Programmatic Analytics",
        "Filters Selected": filters
      }
    );
  };

  const handleGlobalFilterChange = (filters) => {
    const details = searchHierarchyForPerformance({ filters, hierarchy: hierarchy[PROGRAMMATIC_IDENTIFIERS.productKey] })
    if (!!details) {
      if (!!filters?.type && filters?.type === "View jobs") {
        const commonFilters = COMMON_GLOBAL_FILTERS
          .filter(item => ![LOOKER_FILTER_KEYS.DASHBOARD_ID, LOOKER_FILTER_KEYS.AGENCY_ID].includes(item))
          .reduce((acc, item) => ({ ...acc, ...(globalFilters[item] && { [item]: globalFilters[item] }) }), {})
        setJobGroupDetails({ ...details, ...commonFilters })
        return
      }
      const params = Object.fromEntries([...searchParams])
      setSearchParams({
        ...params,
        ...details
      })
    }
  }

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId,
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
        [LOOKER_FILTER_KEYS.FILTER_ID]: filterId,
      } = globalFilters;
      let doesFilterHaveAdvancedFilters = false
      if (!!filterId) {
        const advancedFilters = getAdvancedFiltersFromFilters(filterId, views)
        if (!!advancedFilters?.length) {
          doesFilterHaveAdvancedFilters = true
        }
      }
      const prev = prevFilters.current;
      const shouldClear = (doesFilterHaveAdvancedFilters) ? false : (
        accountId !== prev?.accountId ||
        subAccountId !== prev?.subAccountId ||
        clientId !== prev?.clientId ||
        campaignId !== prev?.campaignId ||
        jobGroupId !== prev?.jobgroupId
      )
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
      toggleJobBreakdown(false);
      if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
        setJobGroupDetails(null);
      }
    };
  }, []);

  useEffect(() => {
    if (!!jobGroupDetails && window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      toggleJobBreakdown(true);
    } else if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      toggleJobBreakdown(false);
    }
  }, [jobGroupDetails]);

  useEffect(() => {
    if (hierarchy) {
      if (
        (hierarchy?.length === 1 ||
          metadata?.exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        hierarchy?.[0]?.clients?.length === 1 &&
        globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] === "" &&
        globalFilters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] === "" &&
        globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.ACCOUNT_NAME]: hierarchy?.[0]?.name,
          [MIXPANEL_ATTRIBUTES_KEY.SUB_ACCOUNT_NAME]: hierarchy?.[0]?.subAccounts?.[0]?.name,
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: hierarchy?.[0]?.subAccounts?.[0]?.clients?.[0]?.name,
        });

        return;
      } else if (
        (hierarchy?.length === 1 ||
          metadata?.exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] === ""
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.ACCOUNT_NAME]: hierarchy?.[0]?.name,
        });

        return;
      } else {
        Mixpanel.trackEvent("Analytics Screen Opened", {});
        return;
      }
    }
  }, [
    hierarchy,
    metadata
  ])

  useEffect(() => {
    const params = Object.fromEntries([...searchParams])
    const filterId = params[LOOKER_FILTER_KEYS.FILTER_ID]
    if (!!filterId && !!views?.length) {
      const advancedFilters = getAdvancedFiltersFromFilters(filterId, views)
      if (!!advancedFilters?.length) {
        const parsed = advancedFilters.map(item => toFilterExpression(item, advancedFilterOptions)).filter(Boolean)
        setAdvancedFilters(parsed)
      }
      const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(params[LOOKER_FILTER_KEYS.FILTER_ID], views, params)
      if (hasGlobalFiltersChanged) {
        setAdvancedFilters([])
      }
    }
  }, [searchParams, views, advancedFilterOptions])

  useEffect(() => {
    if (!!metadata?.apiDashboards?.programmatic?.main?.length) {
      setLocalFilters(lf => {
        const localFilters = getWidgetLocalFilters(metadata?.apiDashboards?.programmatic?.main, globalFilters)
        if (!lf) return localFilters
        return {
          ...lf,
          ...localFilters
        }
      })
    }
  }, [metadata, globalFilters])

  useEffect(() => {
    const canShowCopilotPromo = (() => {
      const seenCopilotPromo = JSON.parse(getItemFromLocalStorage(SEEN_COPILOT_PROMO_LS_KEY) || "{}") || {}
      return !Object.keys(seenCopilotPromo)?.length || !seenCopilotPromo.seen
    })()
    if (canShowCopilotPromo && !!showInsights) {
      toggleCopilotPromo(true)
    }
  }, [showInsights])

  const isSalesDemo = (() => {
    if (!metadata?.isDemoDashboard) return false
    if (Object.keys(metadata?.detailedInsightsFigmaLinks).includes(detailedInsightsDb)) return true
    return false
  })()

  const salesDemoModalClasses = (() => {
    if (!metadata?.isDemoDashboard || !Object.keys(metadata?.detailedInsightsFigmaLinks || {})?.length) return {}
    const keys = Object.keys(metadata?.detailedInsightsFigmaLinks)
    const classMap = keys.reduce((acc, key) => {
      acc[key] = "close"
      return acc
    }, {})
    if (!!isDetailedInsightsOpen) {
      if (keys.includes(detailedInsightsDb)) {
        classMap[detailedInsightsDb] = "open"
      }
    }
    return classMap
  })()

  const detailedInsightsTitle = (() => {
    if (!detailedInsightsDb) return ""
    const config = getConfig(detailedInsightsDb)
    return config?.title || ""
  })()

  const isLoading = !products?.length || !hierarchy;

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === PROGRAMMATIC_IDENTIFIERS.productKey) ||
    !hierarchy?.[PROGRAMMATIC_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...PROGRAMMATIC_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <ProgrammaticContainer isSalesDemo={isSalesDemo}>
      {
        canShowHeaderContent && <EntityCountSummaryData entityCountData={entityCountSummary} />
      }
      <ContentContainer canShowHeaderContent={canShowHeaderContent}>
        {
          canShowHeaderContent && (
            <Subheader
              title={PROGRAMMATIC_IDENTIFIERS.display}
              entity={getSelectedEntityName(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS).name}
              entityType={getSelectedEntityName(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS).type}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              filtersDisabled={isDbLoading}
              filters={combinedFilters}
              showAdvancedFiltersInForm={true}
            />
          )
        }
        {
          canShowHeaderContent && (
            <AdvancedFilters
              filters={advancedFilterOptions}
              view={HOME_DASHBOARD_VIEW}
              onChange={handleFilterSelection}
              value={advancedFilters}
              showPublisherFilter={metadata?.showPublisherFilter}
              className="AdvancedFilters_Main"
              disabled={isDbLoading}
            />
          )
        }
        {
          !isLoading && (
            <Routes>
              <Route
                path={JOB_QUALITY_ROUTE_IDENTIFIER}
                element={<JobQuality />}
              />
              <Route
                path={JOB_COMPENSATION_ROUTE_IDENTIFIER}
                element={<JobCompensation />}
              />
              <Route
                path={`${CUSTOM_DASHBOARDS_ROUTE_IDENTIFIER}/:dashboardId`}
                element={<CustomDashboards />}
              />
              <Route
                path="/"
                exact
                element={
                  <ProgrammaticAPI
                    filters={combinedFilters}
                    advancedFilterOptions={advancedFilterOptions}
                    onDetailedInsights={(db) => {
                      setDetailedInsightsDb(db)
                      toggleDetailedInsights(true)
                    }}
                    onFiltersChange={(opt) => {
                      setLocalFilters(lf => ({ ...lf, ...opt }))
                    }}
                    onGlobalFilterChange={handleGlobalFilterChange}
                    setDbDetails={() => { }}
                  />
                }
              />
              {/* <Route path="*" element={<Navigate to="404" />} /> */}
            </Routes>
          )
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
      {
        !isSalesDemo && (
          <>
            {
              isDetailedInsightsOpen && (
                <Modal onClose={() => toggleDetailedInsights(false)}>
                  <Dialog title={detailedInsightsTitle} onClose={() => toggleDetailedInsights(false)}>
                    <DetailedInsightsAPI
                      filters={combinedFilters}
                      dashboardId={detailedInsightsDb}
                      advancedFilterOptions={advancedFilterOptions}
                    />
                  </Dialog>
                </Modal>
              )
            }
          </>
        )
      }
      {/* {
        (!!metadata?.isDemoDashboard) && (
          <>
            {
              salesDemoDashboards?.map((item) => (
                <Modal onClose={() => toggleDetailedInsights(false)} className={salesDemoModalClasses[item.title]}>
                  <Dialog title={detailedInsightsDb} onClose={() => toggleDetailedInsights(false)}>
                    <DetailedInsightsFigmaEmbed iframeSrc={item.iframeSrc} />
                  </Dialog>
                </Modal>
              ))
            }
          </>
        )
      } */}
      {
        (!isLoading && isCopilotPromoOpen) && (
          <Modal className="CopilotPromo" position="center">
            <CopilotPromo
              onAskCopilot={() => {
                toggleCopilotPromo(false)
                onCopilotOpen()
                setItemInLocalStorage(SEEN_COPILOT_PROMO_LS_KEY, JSON.stringify({ seen: true }))
              }}
              onClose={() => {
                toggleCopilotPromo(false)
                const seen = JSON.parse(getItemFromLocalStorage(SEEN_COPILOT_PROMO_LS_KEY) || "{}") || {}
                if (!seen.seen) {
                  if (seen.count === 1) {
                    setItemInLocalStorage(SEEN_COPILOT_PROMO_LS_KEY, JSON.stringify({ seen: true }))
                  } else if (!seen.count) {
                    setItemInLocalStorage(SEEN_COPILOT_PROMO_LS_KEY, JSON.stringify({ seen: false, count: 1 }))
                  }
                }
              }}
            />
          </Modal>
        )
      }
      {
        isJobBreakdownOpen && (
          <Modal onClose={() => toggleJobBreakdown(false)}>
            <Dialog
              subtitle={`Job group : ${jobGroupDetails?.jobGroupName || ""}`}
              title="Job level breakdown"
              onClose={() => toggleJobBreakdown(false)}
            >
              <JobLevelBreakdown
                jobGroupDetails={jobGroupDetails}
                advancedFiltersFromParent={advancedFilters}
                showPublisherFilter={metadata?.showPublisherFilter}
              />
            </Dialog>
          </Modal>
        )
      }
    </ProgrammaticContainer>
  );
}

export default Programmatic;
