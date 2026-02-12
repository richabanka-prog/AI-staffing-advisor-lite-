import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import {
  DetailedInsightsAPIContainer,
  FilterContainer,
  LoadingContainer,
  WidgetsContainer,
  Row,
  SkeletonContainer
} from './styles';

import FilterWidget from '../../../widgets/Programmatic/FilterWidget';
import Modal from '../Modal';
import ReportDownloadForm from '../../../pages/Reports/ReportDownloadForm';
import WidgetLoader from '../WidgetLoader';
import { alert } from '../Toast';

import { useFetchWidgetData } from '../../../api/detailedInsights';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import {
  buildFilterPayload,
  buildPayload,
  DOWNLOAD_FORMAT_OPTIONS,
  getOrderedWidgets,
  getConfig,
  getLocalFilters,
  processWidgetData,
  parseDownloadedFile
} from './helpers';
import { downloadWidget } from '../../../services/apis';
import Mixpanel from '../../../services/MixPanel';
import { useFetchProgrammaticWidgetsData } from '../../../api/programmatic';
import { MAIN_WIDGET_IDENTIFIER as HIRING_FUNNEL_WIDGET_IDENTIFIER } from './apiBuilders/HiringFunnel';
import { PROGRAMMATIC_IDENTIFIERS, MIXPANEL_ATTRIBUTES_KEY, LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';

const DetailedInsightsAPI = ({
  filters,
  dashboardId,
  advancedFilterOptions
}) => {
  const [filterWidgetSelections, setFilterWidgetSelections] = useState()
  const [widgetFilters, setWidgetFilters] = useState(null)
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false)
  const [isDownloading, toggleDownloading] = useState(false)
  const [widgetToDownload, setWidgetToDownload] = useState(null)

  const {
    apiDashboards,
    filterWidgetApiKey,
    demoDashboards,
    demoAccounts
  } = useGlobalDataStore(
    useShallow((state) => ({
      apiDashboards: state.apiDashboards,
      filterWidgetApiKey: state.filterWidgetApiKey,
      demoDashboards: state.demoDashboards,
      demoAccounts: state.demoAccounts
    }))
  );
  const { globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters
  })))

  const combinedFilters = useMemo(() => {
    if (!widgetFilters) return null
    const finalFilters = {
      ...filters,
      ...widgetFilters,
    };
    return finalFilters;
  }, [filters, widgetFilters])

  const filterConfig = useMemo(() => {
    const config = getConfig(dashboardId)
    return config?.filterConfig || null
  }, [dashboardId])

  const {
    data: { data: { data: filterDataRes = [] } = {} } = {},
    isLoading: isFilterDataLoading
  } = useFetchWidgetData(
    buildFilterPayload({
      filters: combinedFilters,
      advancedFilterOptions,
      widgetId: dashboardId,
      filterWidgetApiKey
    })
  );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter(item => !!item?.["Attributes"]?.length);
      return filterData;
    }
    return []
  }, [filterDataRes])

  const canLoadWidgets = (() => {
    if (!dashboardId) return false
    if (!dashboardId.startsWith(HIRING_FUNNEL_WIDGET_IDENTIFIER)) return true
    return !!filterData?.length && !!combinedFilters?.hiringFunnelFilter
  })()

  const areWidgetsLoading = (() => {
    if (!dashboardId.startsWith(HIRING_FUNNEL_WIDGET_IDENTIFIER)) return false
    return !filterData?.length || !combinedFilters?.hiringFunnelFilter
  })()

  const widgets = useMemo(() => {
    const accountId = globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID];
    const isDemoAccount = demoAccounts?.includes(accountId);
    const dbs = isDemoAccount ? demoDashboards : apiDashboards;
    
    const mainWidget = dbs?.programmatic?.main?.find(item => item.widgetId.startsWith(dashboardId))
    const widgetList = mainWidget?.detailedInsights || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [apiDashboards, demoDashboards, demoAccounts, globalFilters, dashboardId])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchProgrammaticWidgetsData(buildPayload({
    filters: combinedFilters,
    advancedFilterOptions,
    widgets: widgets?.flatMap(row => row),
    enabled: canLoadWidgets
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, widget, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widget.widgetId]: [] }
        return { ...acc, [widget.widgetId]: processWidgetData({ data: data?.data?.data, filters: combinedFilters, widget }) }
      }, {})
    return widgetData
  }, [apiResponse, widgets, combinedFilters, configs])

  const onFilterChange = async (filters) => {
    setWidgetFilters((sf) => ({
      ...sf,
      ...filters,
    }));
    const keys = Object.keys(filters)
    let finalFilters = filterWidgetSelections
    keys.forEach(key => {
      const index = filterConfig?.filtersToUpdate?.findIndex(item => item.name === key)
      if (index !== -1) {
        finalFilters = [
          ...finalFilters?.slice(0, index),
          { key, value: filters[key] },
          ...finalFilters?.slice(index + 1)
        ]
      } else {
        finalFilters = [
          ...finalFilters,
          { key, value: filters[key] }
        ]
      }
    })
    setFilterWidgetSelections(finalFilters)
  };

  const handleDownload = async (format) => {
    if (!!widgetToDownload) {
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(widget => widget.widgetId === widgetToDownload)
        const payload = widget.buildPayload({ filters: combinedFilters, advancedFilterOptions })
        const params = { format }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey })
        parseDownloadedFile({ response, format, name: widget.downloadedFileName })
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
    if (!!filterConfig?.defaultFilters) {
      const defaults = filterConfig.defaultFilters.map(
        (item, index) => ({
          key: filterConfig.filtersToUpdate[index].name,
          value: item.name
        })
      );
      setFilterWidgetSelections(defaults)
    }
  }, [filterConfig])

  useEffect(() => {
    if (!!widgets.length) {
      setWidgetFilters(lf => !lf ? getLocalFilters() : lf)
    }
  }, [widgets])

  useEffect(() => {
    const config = getConfig(dashboardId)
    if (!!config?.title) {
      Mixpanel.trackEvent("Detailed Insights Opened", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      });
    }
  }, [dashboardId])

  const Load = (flex = "1", widgetId) => (
    <LoadingContainer style={{ flex }} key={widgetId}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <DetailedInsightsAPIContainer>
      <FilterContainer>
        {
          (!!filterData && !isFilterDataLoading) && (
            <FilterWidget
              data={filterData}
              config={filterConfig}
              filters={filterWidgetSelections}
              onFilterChange={onFilterChange}
              dashboardId={dashboardId}
            />
          )
        }
        {
          (isFilterDataLoading) && (
            <LoadingContainer>
              <WidgetLoader />
            </LoadingContainer>
          )
        }
      </FilterContainer>
      <WidgetsContainer>
        {
          !!widgets?.length && widgets.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index} isLoading={areWidgetsLoading || Object.values(loaders).some(item => item)}>
              {
                row.map(widget => (
                  (loaders[widget.widgetId] || areWidgetsLoading) ? Load(widget.widgetPosition.width, widget.widgetId) : (
                    <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                      <widget.component
                        data={widgetDataMap[widget.widgetId]}
                        config={widget?.config}
                        filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId], type: widget?.widgetId.includes("table") ? "table" : "graph" }) : null}
                        onFilterChange={(filters) => {
                          setWidgetFilters((sf) => ({
                            ...sf,
                            ...filters,
                          }));
                        }}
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
      </WidgetsContainer>
      {
        isDownloadPopupOpen && (
          <Modal position="center" className="DownloadModal" onClose={toggleDownloadPopup}>
            <ReportDownloadForm
              options={DOWNLOAD_FORMAT_OPTIONS}
              showLoadingIcon
              isLoading={isDownloading}
              onSubmit={handleDownload}
              onClose={() => {
                toggleDownloadPopup(false)
              }} />
          </Modal>
        )
      }
    </DetailedInsightsAPIContainer>
  );
}

export default DetailedInsightsAPI;
