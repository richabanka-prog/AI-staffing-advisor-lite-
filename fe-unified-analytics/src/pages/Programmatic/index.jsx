import React, { useEffect, useMemo, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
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
  FiltersContainer,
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
import ViewMore from "../../components/ViewMore";

import {
  DEVICE_SIZES_PX,
  HOME_DASHBOARD_VIEW,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  EXCHANGE_VISIBILITY,
  PROGRAMMATIC_IDENTIFIERS,
  EMAIL_LS_KEY,
  DEFAULT_COUNTRY_MAP_AMAZON,
  DASHBOARD_MAP,
} from "../../constants/AppConstants";
import { parseFilterExpressions, toFilterExpression } from "../../utils/helpers";
import { hasFiltersChangedInSavedFilter } from "../../components/MainApp/helpers"
import Mixpanel from "../../services/MixPanel";
import { buildEntityCountSummaryPayload, DETAILED_INSIGHTS_API_DASHBOARDS, getAdvancedFiltersFromFilters, getWidgetLocalFilters, searchHierarchyForPerformance, WIDGET_LOCAL_FILTERS } from "./helpers";
import { useFetchEntityCountSummary } from "../../api/programmatic";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getSelectedEntityName, searchHierarchyAcrossProducts, searchHierarchyData } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";
import { getItemFromLocalStorage } from "../../helpers/commonHelper";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";

export const Programmatic = ({
  viewMoreDb,
  jobGroupDetails,
  setViewMoreDb,
  setJobGroupDetails,
  advancedFilters,
  advancedFilterOptions,
  setAdvancedFilters,
  isCurrentDashboardUADashboard,
  setDbDetails
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const {
    hierarchy,
    publisherFilter,
    exchangeVisibility,
    views,
    products,
    weekStart,
    isDemoDashboard,
    detailedInsightsFigmaLinks,
    apiDashboards
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      views: state.views,
      publisherFilter: state.publisherFilter,
      exchangeVisibility: state.exchangeVisibility,
      products: state.products,
      weekStart: state.weekStart,
      isDemoDashboard: state.isDemoDashboard,
      detailedInsightsFigmaLinks: state.detailedInsightsFigmaLinks,
      apiDashboards: state.apiDashboards
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [isDialogOpen, toggleDialog] = useState(false);
  const [isDbLoading, toggleDbLoad] = useState(false);
  const [isJobDialogOpen, toggleJobDialog] = useState(false);
  const [localFilters, setLocalFilters] = useState(null)
  const prevFilters = useRef(null);

  const {
    data: { data: entityCountSummary } = {},
  } = useFetchEntityCountSummary(buildEntityCountSummaryPayload(globalFilters))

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
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters

    if (!advancedFilters.length) return {
      ...filters,
      date: dateGlobal,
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
      ...filters,
      date: dateGlobal,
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
    if (!isDemoDashboard) return []
    const dbs = Object.entries(detailedInsightsFigmaLinks).map(([key, value]) => ({
      title: key,
      iframeSrc: value
    }))
    return dbs
  }, [detailedInsightsFigmaLinks, isDemoDashboard])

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
        setJobGroupDetails({ ...details })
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
    if (viewMoreDb) {
      toggleDialog(true);
    }
  }, [viewMoreDb]);

  useEffect(() => {
    return () => {
      setViewMoreDb(null);
      toggleDialog(false);
      toggleJobDialog(false);
      if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
        setJobGroupDetails(null);
      }
    };
  }, []);

  useEffect(() => {
    if (!!jobGroupDetails && window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      toggleJobDialog(true);
    } else if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      toggleJobDialog(false);
    }
  }, [jobGroupDetails]);

  useEffect(() => {
    if (hierarchy) {
      if (
        (hierarchy?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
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
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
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
    if (!!apiDashboards?.programmatic?.main?.length) {
      setLocalFilters(lf => !lf ? getWidgetLocalFilters(apiDashboards) : lf)
    }
  }, [apiDashboards])

  const isSalesDemo = (() => {
    if (!isDemoDashboard) return false
    const key = viewMoreDb?.dashboardKey
    if (Object.keys(detailedInsightsFigmaLinks).includes(key)) return true
    return false
  })()

  const salesDemoModalClasses = (() => {
    if (!isDemoDashboard || !Object.keys(detailedInsightsFigmaLinks || {})?.length) return {}
    const keys = Object.keys(detailedInsightsFigmaLinks)
    const classMap = keys.reduce((acc, key) => {
      acc[key] = "close"
      return acc
    }, {})
    if (!!isDialogOpen) {
      if (keys.includes(viewMoreDb?.dashboardKey)) {
        classMap[viewMoreDb?.dashboardKey] = "open"
      }
    }
    return classMap
  })()

  const isDetailedInsightsAPIEnabled = useMemo(() => {
    if (!viewMoreDb) return false
    const isDetailedInsightsAPIEnabled = DETAILED_INSIGHTS_API_DASHBOARDS.includes(viewMoreDb?.dashboardKey)
    return isDetailedInsightsAPIEnabled
  }, [viewMoreDb])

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
    <ProgrammaticContainer
      isSalesDemo={isSalesDemo}
      className="ProgrammaticContainer"
      isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
    >
      {isCurrentDashboardUADashboard && (
        <EntityCountSummaryData
          entityCountData={entityCountSummary}
        />
      )}
      <ContentContainer>
        {isCurrentDashboardUADashboard && (
          <Subheader
            title={PROGRAMMATIC_IDENTIFIERS.display}
            entity={getSelectedEntityName(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS).name}
            entityType={getSelectedEntityName(hierarchy, globalFilters, PROGRAMMATIC_IDENTIFIERS).type}
            advancedFilters={advancedFilters}
            advancedFilterOptions={advancedFilterOptions}
            filtersDisabled={isDbLoading}
            showAdvancedFiltersInForm={true}
          />
        )}
        {isCurrentDashboardUADashboard && (
          <FiltersContainer>
            <AdvancedFilters
              filters={advancedFilterOptions}
              view={HOME_DASHBOARD_VIEW}
              onChange={handleFilterSelection}
              value={advancedFilters}
              showPublisherFilter={publisherFilter}
              className="AdvancedFilters_Main"
              disabled={isDbLoading}
            />
          </FiltersContainer>
        )}
        {
          !isLoading && (
            <ProgrammaticAPI
              filters={combinedFilters}
              advancedFilterOptions={advancedFilterOptions}
              onDetailedInsights={setViewMoreDb}
              onFiltersChange={(opt) => {
                setLocalFilters(lf => ({ ...lf, ...opt }))
              }}
              onGlobalFilterChange={handleGlobalFilterChange}
              setDbDetails={setDbDetails}
            />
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
              isDialogOpen && (
                <Modal onClose={() => toggleDialog(false)}>
                  <Dialog title={viewMoreDb?.title} onClose={() => toggleDialog(false)}>
                    {/* {
                      isDetailedInsightsAPIEnabled ?
                        <DetailedInsightsAPI
                          dbDetails={viewMoreDb}
                          advancedFilters={advancedFilters}
                          advancedFilterOptions={advancedFilterOptions}
                        />
                        :
                        <ViewMore
                          dbDetails={viewMoreDb}
                          advancedFilters={advancedFilters}
                          advancedFilterOptions={advancedFilterOptions}
                        />
                    } */}
                    <DetailedInsightsAPI
                      dbDetails={viewMoreDb}
                      advancedFilters={advancedFilters}
                      advancedFilterOptions={advancedFilterOptions}
                    />
                  </Dialog>
                </Modal>
              )
            }
          </>
        )
      }
      {
        (!!isDemoDashboard) && (
          <>
            {
              salesDemoDashboards?.map((item) => (
                <Modal onClose={() => toggleDialog(false)} className={salesDemoModalClasses[item.title]}>
                  <Dialog title={viewMoreDb?.title} onClose={() => toggleDialog(false)}>
                    <DetailedInsightsFigmaEmbed iframeSrc={item.iframeSrc} />
                  </Dialog>
                </Modal>
              ))
            }
          </>
        )
      }
      {isJobDialogOpen && (
        <Modal onClose={() => toggleJobDialog(false)}>
          <Dialog
            subtitle={`Job group : ${jobGroupDetails?.jobGroupName || ""}`}
            title="Job level breakdown"
            onClose={() => toggleJobDialog(false)}
          >
            <JobLevelBreakdown
              jobGroupDetails={jobGroupDetails}
              advancedFiltersFromParent={advancedFilters}
              showPublisherFilter={publisherFilter}
            />
          </Dialog>
        </Modal>
      )}
    </ProgrammaticContainer>
  );
}

export default Programmatic;
