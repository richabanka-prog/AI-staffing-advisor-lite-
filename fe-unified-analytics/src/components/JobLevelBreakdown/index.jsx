import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  startOfMonth,
  isSameDay,
  isAfter,
  subMonths,
} from "date-fns";
import { useShallow } from 'zustand/react/shallow';

import {
  JgBreakdownContainer,
  LoaderContainer,
  ReportContainer,
  ReportHeader,
  Button,
  PaginationContainer,
  TableContainer,
  Header,
  TitleContainer,
  Subtitle
} from './styles'

import Loader from '../common/Loader';
import AdvancedFilters from '../AdvancedFilters';
import SearchBox from '../common/SearchBox';
import DataTable from '../common/DataTable';
import Icon from '../common/Icon';
import Title from '../common/Title';
import Modal from '../common/Modal';
import Pagination from '../common/Pagination';
import BottomModal from '../common/BottomModal';
import ColumnSelection from '../ColumnSelection';
import ColumnSelectionMobileView from '../ColumnSelection/Mobile';

import { GLOBAL_FILTER_KEYS } from "../../constants/AppConstants";
import {
  JOB_PERFORMANCE_REPORT_TITLE,
  REPORTS_CONFIG_MAP,
} from "../../constants/ReportsConstants"
import { useFetchCIFFields, useFetchConversionMetrics, useFetchReportData } from '../../api/reports';
import { formatNumberThousandSeparated, formatUAData, getCurrencySign, parseCurrency, parseFilterExpressions } from "../../utils/helpers"
import {
  buildApi,
  buildConversionMetricsPayload,
  REPORT_API_IDENTIFIER,
} from './helpers';
import {
  getDimensionFilters,
  parseColumnOrder,
  parseColumnSelected,
  parseMetrics
} from '../../pages/Reports/helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { parseColumnsForTable } from '../../pages/Reports/apiHelpers';
import { parseDateToCurrentTimezone } from '../../utils/dateHelpers';
import { PERMISSIONS } from '../../constants/Permissions';

const JobLevelBreakdown = ({
  jobGroupDetails,
  advancedFiltersFromParent,
}) => {
  let [searchParams] = useSearchParams()
  let navigate = useNavigate();

  const { globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters
  })))

  const { permissions } = useGlobalDataStore(useShallow((state) => ({
    permissions: state.permissions,
  })))

  const [advancedFilters, setAdvancedFilters] = useState([])
  const [columnSelections, setColumnSelections] = useState(null)
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [isInitialColumnsSet, toggleInitialColumnsSet] = useState(false)
  const [searchText, setSearchText] = useState("")
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [isColumnSelectionBottomModalOpen, setIsColumnSelectionBottomModalOpen] = useState(false);

  const showPublisherFilter = useMemo(() => {
    return !!permissions?.includes(PERMISSIONS.PUBLISHER_READ)
  }, [permissions])

  const {
    data: { data: { fields: cifFields } = {} } = {},
  } = useFetchCIFFields({ clientId: jobGroupDetails?.[GLOBAL_FILTER_KEYS.CLIENT_ID], enabled: !!jobGroupDetails?.[GLOBAL_FILTER_KEYS.CLIENT_ID] });

  const advancedFilterOptions = useMemo(() => {
    const cifs = Object.entries(cifFields || {})
    let jobFilters = []
    const config = REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE]
    if (config.DIMENSIONS) {
      jobFilters = [
        ...jobFilters,
        ...getDimensionFilters(config.DIMENSIONS, config.JOB_NODES_LOCATION, showPublisherFilter).map(item => ({
          ...item,
          key: item.name,
          filter: item.field,
          parseKey: item.name,
          suggestionsEnabled: true
        }))
      ]
    }
    if (!!cifs?.length) {
      const cifs = Object.entries(cifFields).map(([key, value]) => ({
        name: key,
        key: `${config.PREFIX}_${value.split("cif")[1]}`,
        columnFilterKey: `${config.PREFIX}Param${value.split("cif")[1]}`,
        enabled: true,
        field: `${config.PREFIX}${value.split("cif")[1]}`,
        filter: `${config.PREFIX}${value.split("cif")[1]}`,
        parseKey: key,
        suggestionsEnabled: true
      }))
      jobFilters = [
        ...jobFilters,
        ...cifs,
      ]
    }

    return jobFilters
  }, [showPublisherFilter, cifFields])

  const combinedFilters = useMemo(() => {
    if (!jobGroupDetails || !globalFilters) return null

    let useOldNewTable = "OLD"
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const {
      [GLOBAL_FILTER_KEYS.DASHBOARD_ID]: dashboardId,
      [GLOBAL_FILTER_KEYS.FILTER_ID]: filterId,
      ...filters
    } = globalFilters

    const combined = {
      ...filters,
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: jobGroupDetails?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: jobGroupDetails?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.AGENCY_ID]: jobGroupDetails?.[GLOBAL_FILTER_KEYS.AGENCY_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: jobGroupDetails[GLOBAL_FILTER_KEYS.CLIENT_ID],
      [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: jobGroupDetails[GLOBAL_FILTER_KEYS.CAMPAIGN_ID],
      [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroupDetails[GLOBAL_FILTER_KEYS.JOB_GROUP_ID],
      useOldNewTable,
    }

    if (!advancedFilters?.length) return combined

    const advancedFilersMap = advancedFilters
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
    return { ...combined, ...advancedFilersMap };
  }, [
    globalFilters,
    advancedFilters,
    advancedFilterOptions,
    jobGroupDetails,
  ]);

  const {
    data: { data: { data: conversionMetricKeys = [] } = {} } = {},
    isLoading: isConversionMetricsLoading,
  } = useFetchConversionMetrics(
    buildConversionMetricsPayload({ filters: combinedFilters }),
  );

  const jobMetricKeys = useMemo(() => {
    return parseMetrics({ metrics: conversionMetricKeys, type: JOB_PERFORMANCE_REPORT_TITLE })
  }, [conversionMetricKeys])

  const dimensions = useMemo(() => {
    const config = REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE]
    let dimensions = config.DIMENSIONS
    if (!!config.PREFIX) {
      if (!!Object.entries(cifFields || {})?.length) {
        const cifs = Object.entries(cifFields).map(([key, value]) => ({
          name: key,
          key: `${config.PREFIX}${value.split("cif")[1]}`,
          columnFilterKey: `${config.PREFIX}Param${value.split("cif")[1]}`
        }))
        const jobAdditonalFields = {
          title: "Job additional nodes",
          options: cifs
        }
        dimensions = [...dimensions.slice(0, config.JOB_NODES_LOCATION), jobAdditonalFields, ...dimensions.slice(config.JOB_NODES_LOCATION)]
      }
    }
    if (showPublisherFilter) {
      return dimensions
    }
    return dimensions.filter(dimensionOption => dimensionOption.title.toLowerCase() !== 'publisher')
  }, [showPublisherFilter, cifFields])

  const columnsSelected = useMemo(() => {
    if (isConversionMetricsLoading || !dimensions?.length || !columnSelections) return null

    const selectedDimensions = parseColumnSelected(dimensions, columnSelections, "dimensions")
    const selectedMetrics = parseColumnSelected(jobMetricKeys, columnSelections, "metrics")
    const order = parseColumnOrder({ dimensions: selectedDimensions, metrics: selectedMetrics, order: columnSelections?.order })

    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order
    }
  }, [columnSelections, jobMetricKeys, dimensions, isConversionMetricsLoading])

  const {
    data: { data: { data: data = [] } = {} } = {},
    isLoading: isDataLoading,
  } = useFetchReportData(
    buildApi({
      filters: combinedFilters,
      columns: columnsSelected,
      advancedFilterOptions,
      reportId: reports?.find(report => report.startsWith(REPORT_API_IDENTIFIER))
    })
  )

  const columns = useMemo(() => {
    if (!columnsSelected?.dimensions || !columnsSelected?.metrics) return []

    const currency = getCurrencySign(data, REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE].CURRENCY_KEY)

    const { dimensions, metrics } = parseColumnsForTable({ dimensions: [columnsSelected?.order[0]], metrics: [columnsSelected?.order[1]] })

    if (!dimensions?.length && !metrics?.length) return []

    return [
      ...dimensions.map((item, index) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: JSON.stringify(item),
        backgroundColor: "linear-gradient(0deg, #F9FAFB, #F9FAFB),linear-gradient(0deg, #E8E8E8, #E8E8E8)",
        cell: (cell) => {
          const formatted = `${formatUAData({ value: cell.getValue(), currency, column: cell.column.columnDef.header, placeholder: "-", type: "standard" })}`
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>
          }
          return (index === 0 || index === 1) ? <div style={{ minWidth: "16rem", wordBreak: "break-word" }}>{formatted}</div> : formatted
        },
        sortingFn: item.sortingFn || "alphanumeric"
      })),
      ...metrics.map(item => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor: "linear-gradient(0deg, #F9FAFB, #F9FAFB),linear-gradient(0deg, #E8E8E8, #E8E8E8)",
        cell: (cell) => {
          let formatted = ""
          if (item.label.toLocaleLowerCase() === "spend") {
            formatted = formatNumberThousandSeparated(cell.getValue() ? cell.getValue() : 0, parseCurrency(currency), "standard")
          } else {
            formatted = `${formatUAData({ value: cell.getValue(), currency, column: item.label, placeholder: "-", type: "standard" })}`
          }
          return <div style={{ textAlign: "right" }}>{formatted}</div>
        },
        sortingFn: "alphanumeric"
      }))
    ]
  }, [data, columnsSelected])

  const handleFilterSelection = (filters) => {
    setAdvancedFilters(filters)
  }

  const handleColumnSelection = (columns) => {
    setColumnSelections(columns)
    toggleColumnSelection(false)
  }

  useEffect(() => {
    if (!!advancedFiltersFromParent) {
      setAdvancedFilters(af => [...af, ...advancedFiltersFromParent.filter(item => !!advancedFilterOptions.find(i => i.name === item.key))])
    }
  }, [advancedFiltersFromParent, advancedFilterOptions])

  useEffect(() => {
    if (!!isInitialColumnsSet) return

    if (isConversionMetricsLoading) return

    const config = REPORTS_CONFIG_MAP[JOB_PERFORMANCE_REPORT_TITLE]
    const defaultDimensions = config.DEFAULT_COLUMNS.dimensions
      .filter(item => item.title.toLocaleLowerCase().startsWith("publisher") ? showPublisherFilter : true)
    const defaultMetrics = config.DEFAULT_COLUMNS.metrics
    const order = parseColumnOrder({ dimensions: defaultDimensions, metrics: defaultMetrics })
    setColumnSelections({
      dimensions: defaultDimensions,
      metrics: defaultMetrics,
      order
    })
    toggleInitialColumnsSet(true)
  }, [
    isInitialColumnsSet,
    isConversionMetricsLoading,
    showPublisherFilter
  ])

  if (!Object.keys(combinedFilters || {})?.length) return null;

  return (
    <JgBreakdownContainer>
      <Header>
        <TitleContainer>
          <Icon
            name="arrow-left"
            alt="back"
            onClick={() => {
              const params = Object.fromEntries([...searchParams]);
              const urlSearchParams = "?" + new URLSearchParams(params).toString();
              navigate({
                pathname: "/",
                search: urlSearchParams,
              });
            }}
          />
          <Title text="Job level breakdown" />
        </TitleContainer>
        <Subtitle>Job group : {jobGroupDetails?.jobGroupName || ""}</Subtitle>
      </Header>
      <AdvancedFilters
        filters={advancedFilterOptions}
        onChange={handleFilterSelection}
        value={advancedFilters}
        disabled={isDataLoading}
      />
      <ReportContainer>
        <ReportHeader>
          <SearchBox
            placeholder="Search jobs with title/req id"
            value={searchText}
            className="Job-breakdown__SearchBox"
            onChange={setSearchText}
          />
          <Button
            onClick={() => toggleColumnSelection(!isColumnSelectionOpen)}
            disabled={isDataLoading}
          >
            <Icon name="column" />
            Manage columns
          </Button>
        </ReportHeader>
        {
          (!isDataLoading && !!columns?.length) && (
            <TableContainer>
              <DataTable
                data={data}
                columns={columns}
                searchText={searchText}
                page={page}
                onPageCountChange={(count) => {
                  setPageCount(count)
                  setPage(1)
                }}
              />
            </TableContainer>
          )
        }
        {
          (pageCount > 0 && !isDataLoading) && (
            <PaginationContainer>
              <Pagination
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage}
              />
            </PaginationContainer>
          )
        }
        {
          (isDataLoading || isConversionMetricsLoading) && (
            <LoaderContainer>
              <Loader size="medium" />
            </LoaderContainer>
          )
        }
      </ReportContainer>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection}>
            <ColumnSelection
              dimensions={dimensions}
              metrics={jobMetricKeys}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }
      {isColumnSelectionBottomModalOpen && (
        <BottomModal
          isOpen={isColumnSelectionBottomModalOpen}
          onClose={() => {
            setIsColumnSelectionBottomModalOpen(false)
          }}
        >
          <ColumnSelectionMobileView
            dimensions={dimensions}
            metrics={jobMetricKeys}
            selections={columnsSelected}
            onSubmit={handleColumnSelection}
            onClose={() => {
              setIsColumnSelectionBottomModalOpen(false)
            }}
          />
        </BottomModal>
      )}
    </JgBreakdownContainer>
  );
}

export default JobLevelBreakdown;
