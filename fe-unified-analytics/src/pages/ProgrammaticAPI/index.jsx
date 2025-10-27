import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  ProgrammaticAPIContainer,
  SkeletonContainer,
  Row,
  LoadingContainer,
} from "./styles";

import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../pages/Reports/ReportDownloadForm";
import { alert } from "../../components/common/Toast";
import WidgetLoader from "../../components/common/WidgetLoader";

import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";

import { useFetchProgrammaticWidgetsData } from "../../api/programmatic";
import { buildPayload, getOrderedWidgets, HIRING_FUNNEL_WIDGET_IDENTIFIER, parseDownloadedFile, PUBLISHER_ANALYTICS_WIDGET_IDENTIFIER } from "./helpers";
import { HIRING_FUNNEL_ROUTE, JOB_COMPENSATION_ROUTE, JOB_QUALITY_ROUTE, PUBLISHER_ANALYTICS_ROUTE } from "../../constants/AppRoutes";
import { useGlobalDataStore } from "../../stores/global";
import { downloadWidget } from "../../services/apis";
import { PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import Mixpanel from "../../services/MixPanel";
import { JOB_COMPENSATION_CONFIG_MAP } from "../../pages/JobCompensation/apiBuilder";
import { JOB_QUALITY_WIDGET_IDENTIFIER } from "../JobQuality/helpers";
import BidUpdateWidget from "../../widgets/Programmatic/BidUpdateWidget";
import InsightWidget from "../../widgets/Programmatic/InsightWidget";

const ProgrammaticAPI = ({
  filters,
  advancedFilterOptions,
  onDetailedInsights,
  onFiltersChange,
  onGlobalFilterChange,
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const { apiDashboards, apiDurationTimer, setApiDurationTimer } = useGlobalDataStore(useShallow((state) => ({
    apiDashboards: state.apiDashboards,
    apiDurationTimer: state.apiDurationTimer,
    setApiDurationTimer: state.setApiDurationTimer
  })))

  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDownloading, toggleDownloading] = useState(false);
  const [isFirstRun, toggleFirstRun] = useState(true);
  const [loadAll, toggleLoadAll] = useState(false);
  const runTimer = useRef(null);

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.programmatic?.main || []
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

  const apiResponse = useFetchProgrammaticWidgetsData(buildPayload({
    filters,
    advancedFilterOptions,
    widgets: widgets?.flatMap(row => row),
    loadAll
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
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])


  const handleOnDownload = (id) => {
    toggleDownloadPopup(true)
    setWidgetToDownload(id)
  }

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      onFiltersChange(final)
    } else {
      onFiltersChange({
        [filters.field]: filters.value
      })
    }
  }

  const handleGlobalFilterChange = (filters) => {
    onGlobalFilterChange(filters)
  }

  const handleDownloadSubmit = async (opt) => {
    if (!!widgetToDownload) {
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(widget => widget.widgetId === widgetToDownload)
        const payload = widget.buildPayload({ filters, advancedFilterOptions })
        const params = { format: opt }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey })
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

  const handleDetailedInisights = (id) => {
    const config = DASHBOARD_MAP[id]
    if (id.startsWith(JOB_COMPENSATION_CONFIG_MAP.identifierKey)) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: JOB_COMPENSATION_ROUTE,
        search: urlSearchParams,
      });
      return
    } else if (id.startsWith(JOB_QUALITY_WIDGET_IDENTIFIER)) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: JOB_QUALITY_ROUTE,
        search: urlSearchParams,
      });
    } 
    else if (id.startsWith(HIRING_FUNNEL_WIDGET_IDENTIFIER)) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: HIRING_FUNNEL_ROUTE,
        search: urlSearchParams,
      });
    }
    else if (id.startsWith(PUBLISHER_ANALYTICS_WIDGET_IDENTIFIER)) {
      const params = Object.fromEntries([...searchParams]);
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: PUBLISHER_ANALYTICS_ROUTE,
        search: urlSearchParams,
      });
    }
    else if (!!config) {
      return
    }
    onDetailedInsights(id)
  }

  useEffect(() => {
    const isLoading = Object.values(loaders).some(loader => !!loader)
    if (isLoading && !runTimer.current) {
      runTimer.current = performance.now()
      return
    }
    if (!isLoading && runTimer.current) {
      const apiRunTime = performance.now() - runTimer.current
      if (isFirstRun) {
        const { hierarchy, productsAPI } = apiDurationTimer
        const total = hierarchy + productsAPI + apiRunTime
        console.log("Programmatic dashboard API load profile:", {
          hierarchy: `${(hierarchy / 1000).toFixed(2)}s`,
          productsAPI: `${(productsAPI / 1000).toFixed(2)}s`,
          apiRunTime: `${(apiRunTime / 1000).toFixed(2)}s`,
          total: `${(total / 1000).toFixed(2)}s`,
        })
        setApiDurationTimer(apiDuration => ({
          ...apiDuration,
          programmaticAPI: total,
        }))
        Mixpanel.trackEvent('Programmatic dashboard API load profile:', {
          hierarchy,
          productsAPI,
          apiRunTime,
          total,
        });
        toggleFirstRun(false)
      } else {
        console.log("Programmatic dashboard API load time:", {
          apiRunTime: `${(apiRunTime / 1000).toFixed(2)}s`,
        })
        Mixpanel.trackEvent('Programmatic dashboard API load time:', {
          apiRunTime,
        });
      }
      runTimer.current = null
    }
  }, [loaders, apiDurationTimer, isFirstRun, setApiDurationTimer])

  const Load = (flex = "1") => (
    <LoadingContainer style={{ flex }}>
      <WidgetLoader />
    </LoadingContainer>
  )

  if (!apiDashboards?.programmatic?.main?.length) return null

  return (
    <ProgrammaticAPIContainer onScroll={(e) => {
      const scrolled = e.target.scrollTop
      toggleLoadAll(scrolled > 300)
    }}>
      {
        !!widgets?.length && (
          <>
            {widgets[0] && (
              <Row key={widgets[0][0]?.widgetId}>
                {
                  widgets[0].map(widget => (
                    loaders[widget.widgetId] ? Load(widget.widgetPosition.width) : (
                      <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                        <widget.Component
                          data={widgetDataMap[widget.widgetId]}
                          config={configs[widget.widgetId]}
                          filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters, config: configs[widget.widgetId] }) : null}
                          onFilterChange={handleFilterChange}
                          onGlobalFilterChange={handleGlobalFilterChange}
                          onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                          onDownload={() => handleOnDownload(widget.widgetId)}
                        />
                      </SkeletonContainer>
                    )
                  ))
                }
              </Row>
            )}

            <Row key="bid-update-widget">
              <SkeletonContainer style={{ flex: "3" }}>
                <BidUpdateWidget 
                />
              </SkeletonContainer>
              <SkeletonContainer style={{ flex: "1" , overflow: "visible", zIndex: 2}}>
                <InsightWidget/>
              </SkeletonContainer>
            </Row>

            {widgets.slice(1).map(row => (
              <Row key={row[0]?.widgetId}>
                {
                  row.map(widget => (
                    loaders[widget.widgetId] ? Load(widget.widgetPosition.width) : (
                      <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                        <widget.Component
                          data={widgetDataMap[widget.widgetId]}
                          config={configs[widget.widgetId]}
                          filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters, config: configs[widget.widgetId] }) : null}
                          onFilterChange={handleFilterChange}
                          onGlobalFilterChange={handleGlobalFilterChange}
                          onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                          onDownload={() => handleOnDownload(widget.widgetId)}
                        />
                      </SkeletonContainer>
                    )
                  ))
                }
              </Row>
            ))}
          </>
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
    </ProgrammaticAPIContainer>
  );
}

export default ProgrammaticAPI;
