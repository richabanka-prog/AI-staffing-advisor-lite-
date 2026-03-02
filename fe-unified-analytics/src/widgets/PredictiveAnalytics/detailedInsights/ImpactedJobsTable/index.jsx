import React, { useMemo, useState, useEffect } from "react";

import {
  ImpactedJobsContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
  SubHeaderContainer,
  ButtonsContainer,
  PerformanceButtonContainer,
} from "./styles";

import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import SearchBox from "../../../../components/common/SearchBox";
import Title from "../../../../components/common/Title";
import Icon from "../../../../components/common/Icon";
import Modal from "../../../../components/common/Modal";
import ColumnSelection from "../../../../components/ColumnSelection";
import PerformanceFilters from "./PerformanceFilters"

import {
  getColumnsFromSelections,
  IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS,
  IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS,
  JOB_FILTERS,
  parseColumnOrderByColumns,
  parsePinnedColumns
} from "./helpers";
import DownloadReport from "./DownloadReport";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { useGlobalFiltersStore } from "../../../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { InfoText } from "../../analytics/BreakdownTable/styles";

const ImpactedJobs = ({
  data,
  config,
  searchedTableText,
  setSearchedTableText,
  insight,
  widgetId
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [isDownloadReportOpen, toggleDownloadReport] = useState(false)
  const [columnSelections, setColumnSelections] = useState(IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS)
  const [selectedFilter, setSelectedFilter] = useState(null)
  const [showBackfill, toggleBackfill] = useState(false)
  const [pinnedColumns, setPinnedColumns] = useState([])

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const filteredData = useMemo(() => {
    let ordersBy = []
    if (!!selectedFilter && insight && !!data?.length) {
      if (selectedFilter?.key === JOB_FILTERS[0].key) {
        const orderIds = JSON.parse(insight?.["Order Ids"])?.map(item => item?.toString())
        const impacted = data?.filter(item => orderIds?.includes(item["Order ID"]))
        ordersBy = impacted
      } else {
        ordersBy = data
      }
    }
    if (!searchedTableText) return ordersBy
    return ordersBy.filter(item =>
      item?.["Order Title"]?.toLowerCase().includes(searchedTableText.toLowerCase()) ||
      item?.["Order Category"]?.toLowerCase().includes(searchedTableText.toLowerCase()) ||
      item?.["Order Company"]?.toLowerCase().includes(searchedTableText.toLowerCase()) ||
      item?.["Order Location"]?.toLowerCase().includes(searchedTableText.toLowerCase()) ||
      item?.["Order ID"]?.toLowerCase().includes(searchedTableText.toLowerCase()) ||
      item?.["Cost Center"]?.toLowerCase().includes(searchedTableText.toLowerCase())
    )
  }, [data, searchedTableText, selectedFilter, insight])

  const columns = useMemo(() => {
    if (!config) return []
    return getColumnsFromSelections({ data: filteredData, source: config, selections: columnSelections, showBackfill, toggleBackfill });
  }, [filteredData, config, columnSelections, showBackfill, toggleBackfill]);

  const columnsSelected = useMemo(() => {
    if (!columnSelections) {
      const defaultDimensions = IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.dimensions
      let defaultMetrics = IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.metrics.map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))

      return {
        dimensions: defaultDimensions,
        metrics: defaultMetrics,
        order: parseColumnOrderByColumns({ dimensions: defaultDimensions, metrics: defaultMetrics })
      }
    }
    const selectedDimensions = IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.dimensions
    let selectedMetrics = IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.metrics
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: parseColumnOrderByColumns({
        dimensions: selectedDimensions,
        metrics: selectedMetrics,
        order: columnSelections?.order
      })
    }
  }, [columnSelections])

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  const tableFilters = useMemo(() => {
    if (!data?.length || !insight) return JOB_FILTERS
    const insightOrders = JSON.parse(insight?.["Order Ids"])
    return JOB_FILTERS.map(filter => ({
      ...filter,
      count: filter.key === "Impacted orders" ? insightOrders?.length || 0 : data?.length || 0
    }))
  }, [data, globalFilters])

  useEffect(() => {
    setSelectedFilter(JOB_FILTERS[0])
  }, [])

  return (
    <ImpactedJobsContainer>
      <Header>
        <TitleContainer>
          <Title text={config?.title || "Impacted jobs table"} />
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Icon name="info" />
            <InfoText >
              Table shows the latest order data and is not affected by date filters
            </InfoText>
          </div> 
        </TitleContainer>
        <SubHeaderContainer>
          <SearchBox
            placeholder={"Search by order title, order id, location, category, etc"}
            value={searchedTableText}
            clearIcon={true}
            autoFocus={false}
            onChange={setSearchedTableText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "50%" }}
          />
          <PerformanceButtonContainer>
            <PerformanceFilters
              options={tableFilters}
              selected={selectedFilter}
              onChange={setSelectedFilter}
            />
            <ButtonsContainer>
              <Icon name="columns" onClick={() => toggleColumnSelection(true)} style={{ cursor: "pointer" }} />
              <Icon name="download-dark" onClick={() => toggleDownloadReport(true)} style={{ cursor: "pointer" }} />
            </ButtonsContainer>
          </PerformanceButtonContainer>
        </SubHeaderContainer>
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={filteredData || []}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
              pinnedColumns={parsePinnedColumns(columnsSelected)}
              onPinnedColumnsChange={setPinnedColumns}
            />
          </TableContainer>
        )
      }
      {
        (pageCount > 1 && !!filteredData?.length) && (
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
        isDownloadReportOpen && (
          <Modal position="center" className="DownloadReportModal" onClose={toggleDownloadReport} modalDialogStyle={{ height: "100vh" }}>
            <DownloadReport
              filters={globalFilters}
              insight={insight}
              onClose={() => toggleDownloadReport(false)}
              type={selectedFilter}
              widgetId={widgetId}
            />
          </Modal>
        )
      }
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection} modalDialogStyle={{ height: "100vh" }}>
            <ColumnSelection
              dimensions={IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.dimensions}
              metrics={IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.metrics}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }
    </ImpactedJobsContainer>
  );
};

export default ImpactedJobs;