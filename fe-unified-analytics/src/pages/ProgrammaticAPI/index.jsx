import { useState, useMemo } from "react";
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
import { buildPayload, getOrderedWidgets } from "./helpers";
import { DASHBOARD_MAP } from "../../constants/AppConstants";
import { JOB_COMPENSATION_ROUTE, JOB_QUALITY_ROUTE } from "../../constants/AppRoutes";
import { useGlobalDataStore } from "../../stores/global";

const ProgrammaticAPI = ({
  filters,
  advancedFilterOptions,
  setViewMoreDb,
  onFiltersChange
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const { apiDashboards } = useGlobalDataStore(useShallow((state) => ({
    apiDashboards: state.apiDashboards
  })))

  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDownloading, toggleDownloading] = useState(false);

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.programmatic?.main || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap.slice(0, 7)
  }, [apiDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return {
      ...widgetsConfig,
      // "compare": { "options": [{ "keys": ["Spend", "Sponsored Jobs Count"], "display": "Spend vs Sponsored Job count" }, { "keys": ["Applies", "Sponsored Jobs Count"], "display": "Applies vs Sponsored Job count" }, { "keys": ["Clicks", "Sponsored Jobs Count"], "display": "Clicks vs Sponsored Job count" }, { "keys": ["Spend", "CTA (%)"], "display": "Spend vs CTA" }, { "keys": ["Applies", "CTA (%)"], "display": "Applies vs CTA" }, { "keys": ["Sponsored Jobs Count", "Total Jobs Count"], "display": "Sponsored Job count vs Total Job count" }, { "keys": ["CPA", "Target CPA"], "display": "CPA vs Target CPA" }], "showTitle": true, "title": "Compare", "optionSelection": true, "plotRatio": true, "legends": false, "viewMore": true, "viewMoreDbKey": "comparisonAnalysis", "xAxisKey": "Date", "xAxisKeyType": "date", "multiColor": false, "timeFilter": true, "timeFilterUpdateKey": "compareDatePeriod", "filterTargets": [{ "globalKey": "compareDatePeriod", "localKey": "timeFilter" }, { "globalKey": "weekStartDay", "localKey": "weekStartDay" }] },
      // "source_wise": { "filterTargets": [{ "globalKey": "sourceWiseDatePeriod", "localKey": "timeFilter" }, { "globalKey": "weekStartDay", "localKey": "weekStartDay" }], "showTitle": true, "title": "Source-wise distribution on cumulative", "optionSelection": true, "viewMore": true, "dateKey": "Date", "timeFilter": true, "timeFilterUpdateKey": "sourceWiseDatePeriod", "options": [{ "key": "Cumulative Clicks", "display": "Clicks" }, { "key": "Cumulative Apply Starts", "display": "Apply Starts" }, { "key": "Cumulative Applies", "display": "Applies" }, { "key": "Cumulative Hires", "display": "Hires" }] },
      // "period_over_period_comparison": { "periodSelection": true, "showTitle": true, "title": "Period over period comparison on", "optionSelection": true, "dateKey": "Date", "periodKey": "Prev Current", "modifiedDateKey": "Modified Date", "periodUpdateFilter": "periodSelection", "timeFilter": true, "timeFilterTargetKey": "period_over_period.period_over_period_date_period", "timeFilterUpdateKey": "periodOverPeriodDatePeriod", "timeFilterValueKey": "value", "periodCacheTableKey": "period_over_period.period_over_period_old_new_data", "options": { "metrics": [{ "key": "Spend", "display": "Spend" }, { "key": "Clicks", "display": "Clicks" }, { "key": "Applies", "display": "Applies" }, { "key": "Hires", "display": "Hires" }, { "key": "CTA (%)", "display": "CTA" }, { "key": "CPC", "display": "CPC" }, { "key": "CPA", "display": "CPA" }], "period": [{ "display": "Preceding period (Match day of week)", "value": "ppmdw" }, { "display": "Same period last year (Match day of week)", "value": "spmdw" }, { "display": "Preceding period", "value": "pp" }, { "display": "Same period last year", "value": "sp" }] }, "filterTargets": [{ "globalKey": "periodOverPeriodDatePeriod", "localKey": "timeFilter" }, { "globalKey": "weekStartDay", "localKey": "weekStartDay" }, { "globalKey": "date", "localKey": "date" }, { "globalKey": "periodSelection", "localKey": "period" }] },
      // "performance_breakdown": { "title": "Performance breakdown", "showTitle": true, "view": "performance_metric", "levelSelection": true, "levelOptions": [{ "key": "Clients", "display": "Clients" }, { "key": "Campaigns", "display": "Campaigns" }, { "key": "Jobgroups", "display": "Jobgroups" }], "sortSelection": true, "sortOptions": [{ "key": "All", "display": "All" }, { "key": "Over pacing", "display": "Over Pacing" }, { "key": "Under pacing", "display": "Under Pacing" }, { "key": "Less clicks", "display": "Less Clicks" }, { "key": "High CPC", "display": "High CPC" }, { "key": "Less applies", "display": "Less Applies" }, { "key": "High CPA", "display": "High CPA" }, { "key": "Low CTA", "display": "Low CTA" }], "filterTargets": [{ "globalKey": "performanceBreakdownSort", "localKey": "sort" }, { "globalKey": "performanceBreakdownLevel", "localKey": "level" }, { "globalKey": "date", "localKey": "date" }], "sortFilterKey": "performanceBreakdownSort", "levelFilterKey": "performanceBreakdownLevel" }
    }
  }, [widgets])

  console.log({ filters })

  const apiResponse = useFetchProgrammaticWidgetsData(buildPayload({ filters, advancedFilterOptions, widgets: widgets?.flatMap(row => row) }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return []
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

  const handleDownloadSubmit = async (opt) => {
    console.log({ opt })
    // if (!!widgetPayload) {
    //   toggleDownloading(true)
    //   try {
    //     const params = {
    //       apply_formatting: true,
    //       apply_vis: true
    //     }
    //     const response = await getReportsDownloadUsingRunInlineQuery(
    //       getDownloadPayload(widgetPayload, CONFIG_MAP[dbDetails?.dashboardKey], downloadWidgetType),
    //       format,
    //       params
    //     );
    //     downloadCSV(response, dbDetails?.title, format);
    //     toggleDownloading(false)
    //     toggleDownloadPopup(false)
    //   } catch (error) {
    //     console.log("Error during widget download", error)
    //     alert("Error in downloading report. Please try again later.", "error")
    //     toggleDownloading(false)
    //   }
    // }
  }

  const handleDetailedInisights = (id) => {
    console.log({ id })
  }

  const Load = (flex = "1") => (
    <LoadingContainer style={{ flex }}>
      <WidgetLoader />
    </LoadingContainer>
  )

  if (!apiDashboards?.programmatic?.main?.length) return null

  return (
    <ProgrammaticAPIContainer>
      {
        !!widgets?.length && widgets.map(row => (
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
                      onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                      onDownload={() => handleOnDownload(widget.widgetId)}
                    />
                  </SkeletonContainer>
                )
              ))
            }
          </Row>
        ))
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
