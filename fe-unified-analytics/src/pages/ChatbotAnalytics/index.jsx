import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  ChatbotAnalyticsContainer,
  ContentContainer,
  EmptyContainer,
  HeaderContainer,
  LoadingContainer,
  Row,
  SkeletonContainer,
} from "./styles";

import Loader from "../../components/common/Loader";
import Locked from "../../components/common/Locked";
import Modal from "./../../components/common/Modal";
import Subheader from "../../components/common/Subheader";
import WidgetLoader from "../../components/common/WidgetLoader";
import ReportDownloadForm from "../Reports/ReportDownloadForm";

import { useFetchChatbotAnalyticsWidgetData, useFetchChatbotAnalyticsWidgetsData } from "../../api/chatbot";
import { CHATBOT_ANALYTICS_IDENTIFIERS, CRM_IDENTIFIERS, LOOKER_FILTER_KEYS, MHA_ACCOUNT_ID, MIND_FIELD_ACCOUNT_ID, FAMILY_FIRST_ACCOUNT_ID, INERGROUP_ACCOUNT_ID } from "../../constants/AppConstants";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { buildPayload, getConfig, getLocalFilters, getOrderedWidgets, parseDownloadedFile } from "./helpers";
import { downloadWidget } from "../../services/apis";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";
import ChatbotDetailedInsights from "./ChatbotDetailedInsights";

import { DOWNLOAD_FORMAT_OPTIONS } from "../ChatbotAnalytics/ChatbotDetailedInsights/helpers";
import Dialog from "../../components/common/Dialog";
import { getImageUrl } from "../../constants/ApiRoutes";

const CHATBOT_ANALYTICS_BANNER = "ChatbotAnalytics_banner.png"

const ChatbotAnalytics = () => {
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
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [detailedInsightsDb, setDetailedInsightsDb] = useState(null);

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

    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
    };
  }, [globalFilters, localFilters, weekStart]);

  const isLoading = !products?.length || !hierarchy;

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.chatbotAnalytics?.main || []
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

  const apiResponse = useFetchChatbotAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading,
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])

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
        const payload = widget.buildPayload({ filters: combinedFilters, advancedFilterOptions: [] })
        const params = { format: opt }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: CHATBOT_ANALYTICS_IDENTIFIERS.apiIdentifierKey })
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
    Mixpanel.trackEvent("Chatbot Analytics Opened", {});
  }, []);

  useEffect(() => {
    if (!!apiDashboards?.chatbotAnalytics?.main?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters() : lf)
    }
  }, [apiDashboards])

  const isMindField = useMemo(() => {
    return globalFilters?.accountId === MIND_FIELD_ACCOUNT_ID;
  }, [globalFilters])

  const isMHA = useMemo(() => {
    return globalFilters?.accountId === MHA_ACCOUNT_ID;
  }, [globalFilters])

  const isFamilyFirst = useMemo(() => {
    return globalFilters?.accountId === FAMILY_FIRST_ACCOUNT_ID;
  }, [globalFilters])

  const isInnerGroup = useMemo(() => {
    return globalFilters?.accountId === INERGROUP_ACCOUNT_ID;
  }, [globalFilters])

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    (!isMindField && !isMHA && !isFamilyFirst && !isInnerGroup)

  if (isLocked && !isLoading ) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    return (
      <Locked
        title="Chatbot Analytics is currently unavailable for the selected account."
        imageUrl={CHATBOT_ANALYTICS_BANNER}
      />
    )
  }

  if (!apiDashboards?.chatbotAnalytics?.main?.length) return null

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  const detailedInsightsTitle = (() => {
    if (!detailedInsightsDb) return ""
    const config = getConfig(detailedInsightsDb)?.config || {}
    return config?.title || ""
  })()

  return (
    <ChatbotAnalyticsContainer>
      <HeaderContainer>
        <Subheader
          title="Chatbot Analytics"
          entity={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              CRM_IDENTIFIERS
            ).name
          }
          entityType={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              CRM_IDENTIFIERS
            ).type
          }
          filtersDisabled={Object.values(loaders).some(Boolean)}
          showSaveSchedule={false}
        />
      </HeaderContainer>
      {/* <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          onChange={setAdvancedFilters}
          value={advancedFilters}
          disabled={Object.values(loaders).some(Boolean)}
          fetchSuggestionsFromParent
          suggestionsFromParent={suggestions}
          onExternalSearchChange={handleFilterSearchTextChange}
        />
      </FiltersContainer> */}
      <ContentContainer>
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
                        onDetailedInsights={() => {
                          setDetailedInsightsDb(widget.widgetId)
                          toggleDetailedInsights(true)
                        }}
                        widgetId={widget.widgetId}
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
        {
          isDetailedInsightsOpen && (
            <Modal onClose={() => toggleDetailedInsights(false)}>
              <Dialog title={detailedInsightsTitle} onClose={() => toggleDetailedInsights(false)}>
                <ChatbotDetailedInsights
                  filters={combinedFilters}
                  dashboardId={detailedInsightsDb}
                />
              </Dialog>
            </Modal>
          )
        }
      </ContentContainer>
    </ChatbotAnalyticsContainer >
  );
};

export default ChatbotAnalytics;
