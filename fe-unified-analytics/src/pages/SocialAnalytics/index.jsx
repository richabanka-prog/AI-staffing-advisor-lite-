import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import {
  SocialAnalyticsContainer,
  ContentContainer,
  HeaderContainer,
  Row,
  SkeletonContainer,
  LoadingContainer,
  EmptyContainer,
  FiltersContainer
} from "./styles";

import Subheader from "../../components/common/Subheader";
import WidgetLoader from "../../components/common/WidgetLoader";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../Reports/ReportDownloadForm";
import AdvancedFilters from "../../components/AdvancedFilters";
import Locked from "../../components/common/Locked";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { SOCIAL_ANALYTICS_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { buildPayload, getAdvancedFilterOptions, getLocalFilters, getOrderedWidgets } from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { useFetchCampaigns, useFetchSocialAnalyticsWidgetData, useFetchSocialAnalyticsWidgetsData, useFetchSuggestions } from "../../api/socialAnalytics";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";

import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { downloadWidget } from "../../services/apis";
import { parseDownloadedFile } from "./helpers";
import { parseFilterExpressions } from "../../utils/helpers";
import { WIDGET_IDENTIFIER as PERFORMANCE_WIDGET_IDENTIFIER, processTotalData } from "./apiBuilders/Performance";

const SOCIAL_ANALYTICS_BANNER = "SocialAnalytics.png"

const SocialAnalytics = () => {
  const {
    hierarchy,
    products,
    apiDashboards,
    weekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      apiDashboards: state.apiDashboards,
      weekStart: state.weekStart,
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null)
  const [loadAll, toggleLoadAll] = useState(false);
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState([])
  const [suggestions, setSuggestions] = useState([])

  const {
    data: { data: segments = [] } = {},
    isLoading: isSegmentsLoading
  } =
    useFetchSuggestions({
      accountId: globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      subaccountId: globalFilters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      clientId: globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]
    });

  const {
    data: { data: campaigns = [] } = {},
    isLoading: isCampaignsLoading
  } =
    useFetchCampaigns(globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]);

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(campaigns)
  }, [campaigns])

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters

    const combined = advancedFilters
      ?.map((item) => ({
        ...item,
        ...advancedFilterOptions.find((i) => i.name === item.key),
      }))
      ?.reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );

    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
      ...combined
    };
  }, [globalFilters, localFilters, weekStart, advancedFilters, advancedFilterOptions]);

  const isLoading = !products?.length || !hierarchy || isCampaignsLoading;

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.socialAnalytics?.main || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [apiDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const {
    data: { data: { data: performanceTotalData = [] } = {} } = {},
    isLoading: isPerformanceTotalDataLoading,
  } = useFetchSocialAnalyticsWidgetData(
    buildPayload({
      filters: combinedFilters,
      advancedFilterOptions,
      widgets: widgets?.flatMap(row => row).filter(widget => widget.widgetId.startsWith(PERFORMANCE_WIDGET_IDENTIFIER)),
      enabled: true,
      suffix: "total"
    })?.[0] || null
  );

  const apiResponse = useFetchSocialAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    advancedFilterOptions,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading,
    loadAll
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle
        if (widgetId.startsWith(PERFORMANCE_WIDGET_IDENTIFIER)) {
          return { ...acc, [widgetId]: apiResponse[index]?.isLoading || apiResponse[index]?.isIdle || isPerformanceTotalDataLoading }
        }
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets, isPerformanceTotalDataLoading])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        if (widgetId.startsWith(PERFORMANCE_WIDGET_IDENTIFIER)) {
          return { ...acc, [widgetId]: processTotalData({ data: data?.data?.data, totalData: performanceTotalData }) }
        }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets, performanceTotalData])

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      setLocalFilters(lf => ({ ...lf, ...final }))
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }))
    }
  }

  const handleDownloadSubmit = async (opt) => {
    if (!!widgetToDownload) {
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(widget => widget.widgetId === widgetToDownload)
        const payload = widget.buildPayload({ filters: combinedFilters, advancedFilterOptions })
        const params = { format: opt }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: SOCIAL_ANALYTICS_IDENTIFIERS.apiIdentifierKey })
        parseDownloadedFile({ response, format: opt, name: widget.downloadedFileName })
        toggleDownloading(false)
        toggleDownloadPopup(false)
      } catch (error) {
        console.log("Error during widget download", error)
        alert("Error in downloading report. Please try again later.", "error")
        toggleDownloading(false)
      }
    }
  }

  const handleFilterSearchTextChange = ({ filter, searchText }) => {
    if (!filter?.key || !segments?.[filter?.key]) return
    setSuggestions(segments[filter.key]?.filter(item => item.toLowerCase().includes(searchText.toLowerCase())))
  }

  useEffect(() => {
    Mixpanel.trackEvent("Social Analytics Opened", {});
  }, []);

  useEffect(() => {
    if (!!apiDashboards?.socialAnalytics?.main?.length && !!campaigns?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters(campaigns) : lf)
    }
  }, [apiDashboards, campaigns?.length])

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] || !globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID] ||
    !products.find(item => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey) ||
    !hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    const isProductNotAccessible = !products?.find(item => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey)
    return (
      <Locked
        title="Select a specific client to view social analytics"
        texts={[
          "This page provides analytics tailored to specific clients. Please select a client from the dropdown to view the relevant data."
        ]}
        imageUrl={SOCIAL_ANALYTICS_BANNER}
      />
    )
  }

  if (!apiDashboards?.socialAnalytics?.main?.length) return null

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <SocialAnalyticsContainer>
      <HeaderContainer>
        <Subheader
          title="Social Analytics"
          entity={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              SOCIAL_ANALYTICS_IDENTIFIERS
            ).name
          }
          entityType={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              SOCIAL_ANALYTICS_IDENTIFIERS
            ).type
          }
          filtersDisabled={Object.values(loaders).some(Boolean)}
          showSaveSchedule={false}
        />
      </HeaderContainer>
      <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          onChange={setAdvancedFilters}
          value={advancedFilters}
          disabled={Object.values(loaders).some(Boolean)}
          fetchSuggestionsFromParent
          suggestionsFromParent={suggestions}
          onExternalSearchChange={handleFilterSearchTextChange}
        />
      </FiltersContainer>
      <ContentContainer onScroll={(e) => {
        const scrolled = e.target.scrollTop
        toggleLoadAll(scrolled > 300)
      }}
      >
        {
          (!isLoading && !!widgets?.length) && widgets.map(row => (
            <Row key={row[0]?.widgetId}>
              {
                row.map(widget => (
                  loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                    <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                      <widget.Component
                        data={widgetDataMap[widget.widgetId]}
                        config={configs[widget.widgetId]}
                        filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                        onFilterChange={handleFilterChange}
                        onDownload={() => {
                          toggleDownloadPopup(true)
                          setWidgetToDownload(widget.widgetId)
                        }}
                      />
                    </SkeletonContainer>
                  )
                ))
              }
            </Row>
          ))
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
        {
          isDownloadPopupOpen && (
            <Modal position="center" className="WidgetDownloadModal" onClose={toggleDownloadPopup}>
              <ReportDownloadForm
                options={DOWNLOAD_FORMAT_OPTIONS}
                showLoadingIcon
                isLoading={isDownloading}
                onSubmit={handleDownloadSubmit}
                onClose={() => {
                  toggleDownloadPopup(false)
                }} />
            </Modal>
          )
        }
      </ContentContainer>
    </SocialAnalyticsContainer >
  );
};

export default SocialAnalytics;
