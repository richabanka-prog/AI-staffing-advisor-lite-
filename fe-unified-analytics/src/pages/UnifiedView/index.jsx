import React, { useState, useEffect, useMemo } from "react";
import { useShallow } from 'zustand/react/shallow';
import { useSearchParams } from "react-router-dom";
import { startOfMonth, subMonths, isSameDay, isAfter, subDays, differenceInDays } from "date-fns";

import {
  UnifiedViewContainer,
  Header,
  Body,
  EmptyContainer,
  LoadingContainer,
  Row,
  SkeletonContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Loader from "../../components/common/Loader";
import WidgetLoader from "../../components/common/WidgetLoader";
import ReportDownloadForm from "../Reports/ReportDownloadForm";
import Modal from "../../components/common/Modal";
import Upgrade from "../../components/common/Locked";

import { buildPayload, getLocalFilters, getOrderedWidgets, parseDownloadedFile } from "./helpers"
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { DATE_OPTIONS, LOOKER_FILTER_KEYS, UNIFIED_VIEW_IDENTIFIERS } from "../../constants/AppConstants";
import { formatDate, parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import Mixpanel from "../../services/MixPanel";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";
import { useFetchUnifiedViewWidgetsData } from "../../api/unifiedView";
import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { alert } from "../../components/common/Toast";
import { downloadWidget } from "../../services/apis";


const UnifiedView = () => {
  const {
    products,
    hierarchy,
    apiDashboards,
  } = useGlobalDataStore(
    useShallow((state) => ({
      products: state.products,
      hierarchy: state.hierarchy,
      apiDashboards: state.apiDashboards,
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
  const [isDbLoading, toggleDbLoading] = useState(false)
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);

  const combinedFilters = useMemo(() => {
    let [useOldNewTable, trendUseOldNewTable] = ["OLD", "OLD"]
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
        trendUseOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters
    const combined = {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      trendUseOldNewTable,
      ...localFilters,
    }
    return combined
  }, [localFilters, globalFilters])

  const isLoading = !products?.length || !hierarchy || !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID];

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.unifiedView?.main || []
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

  const apiResponse = useFetchUnifiedViewWidgetsData(buildPayload({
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
        const payload = widget.buildPayload({ filters: combinedFilters })
        const params = { format: opt }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: UNIFIED_VIEW_IDENTIFIERS.apiIdentifierKey })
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

  useEffect(() => {
    if (!!apiDashboards?.unifiedView?.main?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters() : lf)
    }
  }, [apiDashboards])

  useEffect(() => {
    Mixpanel.trackEvent("Overview Analytics Opened", {});
  }, []);

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey) ||
    !hierarchy?.[UNIFIED_VIEW_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...UNIFIED_VIEW_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <UnifiedViewContainer>
      <Header>
        <Subheader
          entity={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).type}
          filters={combinedFilters}
          showWelcomeText
          filtersDisabled={isDbLoading}
        />
      </Header>
      <Body>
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
      </Body>
    </UnifiedViewContainer>
  );
};

export default UnifiedView;
