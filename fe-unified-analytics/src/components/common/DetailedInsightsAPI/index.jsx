import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import {
  DetailedInsightsAPIContainer,
  FilterContainer,
  LoadingContainer,
  WidgetsContainer,
  WidgetContainer,
  TableContainer
} from './styles';

import FilterWidget from '../../../widgets/Programmatic/FilterWidget';
import TableWidget from '../../../widgets/Programmatic/TableWidget';
import Modal from '../Modal';
import ReportDownloadForm from '../../../pages/Reports/ReportDownloadForm';
import { alert } from '../Toast';
import WidgetLoader from '../WidgetLoader';

import { useFetchWidgetData } from '../../../api/detailedInsights';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import {
  buildFilterPayload,
  buildPayload,
  getLookerFilterWithoutDashboardId,
  processWidgetData,
  processTableData,
  CONFIG_MAP,
  downloadCSV,
  DOWNLOAD_FORMAT_OPTIONS,
  getDownloadPayload
} from './helpers';
import { useFetchFilterDataViewMore } from '../../../api/common';
import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import { parseFilterExpressions } from '../../../utils/helpers';
import { getReportsDownloadUsingRunInlineQuery } from '../../../services/apis';
import Mixpanel from '../../../services/MixPanel';

const DetailedInsightsAPI = ({
  dbDetails,
  advancedFilters,
  advancedFilterOptions
}) => {
  const [selectedFilters, setSelectedFilters] = useState({})
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false)
  const [isDownloading, toggleDownloading] = useState(false)
  const [downloadWidgetType, setDownloadWidgetType] = useState("")

  const apiDurationTimer = useRef(null)

  const {
    models,
    dashboards
  } = useGlobalDataStore(
    useShallow((state) => ({
      models: state.models,
      dashboards: state.dashboards
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const combinedFilters = useMemo(() => {
    const dashboardId = dashboards?.[dbDetails?.dashboardKey]?.id
    const advFilters = advancedFilters?.reduce(
      (acc, item) => ({
        ...acc,
        ...parseFilterExpressions(item, advancedFilterOptions),
      }),
      {}
    );
    const filters = {
      ...getLookerFilterWithoutDashboardId(globalFilters),
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId,
      ...advFilters,
      ...selectedFilters,
    };
    return filters;
  }, [
    advancedFilters,
    advancedFilterOptions,
    globalFilters,
    dashboards,
    dbDetails,
    selectedFilters
  ])

  const filterConfig = useMemo(() => {
    return CONFIG_MAP[dbDetails?.dashboardKey]?.filterConfig || null
  }, [dbDetails])

  const widgetPayload = useMemo(() => {
    return buildPayload({ filters: combinedFilters, models, dbDetails })
  }, [combinedFilters, models, dbDetails])

  const {
    data: { data: filterDataRes = [] } = {},
    isLoading: isFilterDataLoading
  } = useFetchFilterDataViewMore(
    buildFilterPayload({ filters: globalFilters, models, dbDetails }),
    { ...globalFilters, dashboardKey: dbDetails?.dashboardKey }
  )

  const {
    data: { data: widgetDataRes = [] } = {},
    status: widgetResponseStatus
  } = useFetchWidgetData(
    widgetPayload,
    combinedFilters,
  );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter(
        (filterDataValue) => !!filterDataValue?.["filter_data.attributes"]
      );
      return filterData;
    }
    return []
  }, [filterDataRes])

  const widgetData = useMemo(() => {
    if (!!widgetDataRes && Array.isArray(widgetDataRes)) {
      return processWidgetData({ data: widgetDataRes, dbDetails });
    }
    return []
  }, [widgetDataRes, dbDetails])

  const tableData = useMemo(() => {
    if (!!widgetDataRes && Array.isArray(widgetDataRes)) {
      return processTableData({ data: widgetDataRes, dbDetails });
    }
    return []
  }, [widgetDataRes, dbDetails])

  const filterWidgetFilters = useMemo(() => {
    let filters = null;
    if (!!filterConfig?.defaultFilters) {
      filters = filterConfig.defaultFilters.map(
        (item) => item.name
      );
    }
    return filters;
  }, [filterConfig]);

  const WidgetComponent = useMemo(() => {
    return CONFIG_MAP[dbDetails?.dashboardKey]?.component || null
  }, [dbDetails])

  const widgetAndTableFilters = useMemo(() => {
    if (!dbDetails) return null
    const config = CONFIG_MAP[dbDetails?.dashboardKey].widgetConfig
    if (!config?.filters?.length) return null
    return Object.values(selectedFilters || {})
  }, [dbDetails, selectedFilters])

  const onFilterChange = async (filters) => {
    setSelectedFilters((sf) => ({
      ...sf,
      ...filters,
    }));
  };

  const handleDownload = async (format) => {
    if (!!widgetPayload) {
      toggleDownloading(true)
      try {
        const params = {
          apply_formatting: true,
          apply_vis: true
        }
        const response = await getReportsDownloadUsingRunInlineQuery(
          getDownloadPayload(widgetPayload, CONFIG_MAP[dbDetails?.dashboardKey], downloadWidgetType),
          format,
          params
        );
        downloadCSV(response, dbDetails?.title, format);
        toggleDownloading(false)
        toggleDownloadPopup(false)
      } catch (error) {
        console.log("error during widget download", error)
        alert("Error in downloading report. Please try again later.", "error")
        toggleDownloading(false)
      }
    }
  }

  useEffect(() => {
    if (!!filterConfig?.defaultFilters) {
      const filterKeys = filterConfig?.filtersToUpdate.map(item => item.name)
      const defaults = filterConfig.defaultFilters.map(
        (item) => item.name
      );
      const initFilters = filterKeys.reduce((acc, item, index) => ({
        ...acc,
        [item]: defaults[index]
      }), {})
      setSelectedFilters(initFilters)
    }
  }, [filterConfig])

  useEffect(() => {
    if (widgetResponseStatus === "loading") {
      apiDurationTimer.current = performance.now();
    } else if (widgetResponseStatus === "success" && !!apiDurationTimer.current) {
      const duration = performance.now() - apiDurationTimer.current;
      apiDurationTimer.current = null;
      console.log("Detailed insights API performance Metrics:", {
        runDuration: `${(duration / 1000).toFixed(2)}s`,
        dashboardId: dbDetails?.dashboardKey,
      });
      Mixpanel.trackEvent('Detailed insights API performance Metrics', {
        dashboardId: dbDetails?.dashboardKey,
        runDuration: duration,
      });
    }
  }, [widgetResponseStatus, dbDetails])

  return (
    <DetailedInsightsAPIContainer>
      <FilterContainer>
        {
          (!!filterData && !isFilterDataLoading) && (
            <FilterWidget
              data={filterData}
              config={filterConfig}
              filters={filterWidgetFilters}
              onFilterChange={onFilterChange}
              dashboardKey={dbDetails?.dashboardKey}
              widgetTitle={dbDetails?.title}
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
          (widgetResponseStatus !== "success") && (
            <>
              <LoadingContainer>
                <WidgetLoader />
              </LoadingContainer>
              <LoadingContainer>
                <WidgetLoader />
              </LoadingContainer>
            </>
          )
        }
        {
          (widgetResponseStatus === "success" && !!widgetData) && (
            <WidgetContainer>
              <WidgetComponent
                data={widgetData}
                config={CONFIG_MAP[dbDetails?.dashboardKey]?.widgetConfig}
                filters={widgetAndTableFilters}
                uiConfig={{ width: window.innerWidth }}
                onDownload={() => {
                  toggleDownloadPopup(true)
                  setDownloadWidgetType("chart")
                }}
              />
            </WidgetContainer>
          )
        }
        {
          (widgetResponseStatus === "success" && !!tableData) && (
            <TableContainer>
              <TableWidget
                data={tableData}
                config={CONFIG_MAP[dbDetails?.dashboardKey]?.tableConfig}
                filters={widgetAndTableFilters}
                onDownload={() => {
                  toggleDownloadPopup(true)
                  setDownloadWidgetType("table")
                }}
              />
            </TableContainer>
          )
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
