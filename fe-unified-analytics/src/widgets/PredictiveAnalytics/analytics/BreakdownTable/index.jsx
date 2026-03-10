import React, { useMemo, useState, useEffect } from "react";

import {
  BreakdownTableContainer,
  ButtonsContainer,
  Header,
  TitleContainer,
  PaginationContainer,
  SubHeaderContainer,
  TableContainer,
  Note,
  InfoContainer,
  Arrow,
  InfoText
} from "./styles";
import { useShallow } from "zustand/react/shallow";


import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";
import SearchBox from "../../../../components/common/SearchBox";
import Title from "../../../../components/common/Title";
import ColumnSelection from "../../../../components/ColumnSelection";
import Icon from "../../../../components/common/Icon";
import Modal from "../../../../components/common/Modal";
import DownloadReport from "./DownloadReport";

import {
  BREAKDOWN_TABLE_COLUMN_DEFAULTS,
  BREAKDOWN_TABLE_DEFAULT_SELECTIONS,
  getColumnsFromSelections,
  parseColumnOrderByColumns,
  parsePinnedColumns,
  buildPayload
} from "./helpers";
import Mixpanel from "../../../../services/MixPanel";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";
import { PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import { useGlobalDataStore } from "../../../../stores/global";

const DEFAULT_PAGE_SIZE = 10;

const BreakdownTable = ({
  data,
  config,
  filters,
  combinedFilters,
  advancedFilters,
  advancedFiltersOptions,
  widgetId
}) => {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [searchText, setSearchText] = useState("")
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [isDownloadReportOpen, toggleDownloadReport] = useState(false)
  const [columnSelections, setColumnSelections] = useState(BREAKDOWN_TABLE_DEFAULT_SELECTIONS)
  const [showBackfill, setShowBackfill] = useState(false)
  const [pinnedColumns, setPinnedColumns] = useState([])
  const [isInfoHovering, toggleHovering] = useState(false)

  const {
    dashboards,
  } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
  })));

  const {
    data: { data: { main: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({ dashboards, filters, productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey })
  });

  const {
    data: { data: { data: table = [] } = {} } = {},
    isPending: isTableLoading,
    isFetching: isTableFetching,
  } =
    useFetchWidgetData(buildPayload({
      widgetId,
      advancedFilterOptions: advancedFiltersOptions,
      filters: combinedFilters,
      enabled: true,
      searchText,
      pageNumber: page,
      pageSize,
    }));

  const tableData = table?.length ? table : data;
  const totalCount = table?.[0]?.["Total Count"] ?? data?.[0]?.["Total Count"] ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize) || 1;


  const columns = useMemo(() => {
    if (!config) return []
    return getColumnsFromSelections({ data: tableData, config, source: filters?.source, selections: columnSelections, showBackfill, toggleBackfill: setShowBackfill });
  }, [tableData, config, filters?.source, columnSelections, showBackfill]);

  const columnsSelected = useMemo(() => {
    if (!columnSelections) {
      const defaultDimensions = BREAKDOWN_TABLE_COLUMN_DEFAULTS.dimensions
      let defaultMetrics = BREAKDOWN_TABLE_COLUMN_DEFAULTS.metrics.map(item => ({ ...item, options: item.options.map(opt => ({ ...opt, id: JSON.stringify(opt) })) }))

      return {
        dimensions: defaultDimensions,
        metrics: defaultMetrics,
        order: parseColumnOrderByColumns({ dimensions: defaultDimensions, metrics: defaultMetrics, order: columnSelections?.order })
      }
    }
    const selectedDimensions = columnSelections.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions
    let selectedMetrics = columnSelections.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: parseColumnOrderByColumns({ dimensions: selectedDimensions, metrics: selectedMetrics, order: columnSelections?.order })
    }
  }, [columnSelections])

  useEffect(() => {
    setPage(1);
  }, [searchText, pageSize]);

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  return (
    <BreakdownTableContainer>
      <Header>
        <TitleContainer>
          <Title text={config?.title || "Breakdown table"} />
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Icon name="info" />
            <InfoText >
              Table shows the latest order data and is not affected by date filters
            </InfoText>
          </div> 
        </TitleContainer>
        <SubHeaderContainer>
          <SearchBox
            placeholder={"Search by order title, order id"}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "50%" }}
          />
          <ButtonsContainer>
            <Icon
              name="columns"
              onClick={() => {
                Mixpanel.trackEvent("PA Managed Columns Accessed");
                toggleColumnSelection(true)
              }}
              height="24"
              width="24"
              style={{ cursor: "pointer" }}
            />
            <Icon
              name="download-dark"
              onClick={() => toggleDownloadReport(true)}
              height="20"
              width="20"
              style={{ cursor: "pointer" }}
            />
          </ButtonsContainer>
        </SubHeaderContainer>
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={isTableFetching ? [] : (tableData || [])}
              columns={columns}
              headerOptionsEnabled={false}
              isLoading={isTableLoading || isTableFetching}
              pinnedColumns={parsePinnedColumns(columnsSelected)}
              onPinnedColumnsChange={setPinnedColumns}
            />
          </TableContainer>
        )
      }
      {
        totalCount > 0 && (
          <PaginationContainer>
            <Note>
              {`Showing ${(page - 1) * pageSize + 1}-${Math.min(page * pageSize, totalCount)} of ${totalCount} records.`}
            </Note>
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
              onClose={() => toggleDownloadReport(false)}
              filters={combinedFilters}
              advancedFilters={advancedFilters}
              advancedFiltersOptions={advancedFiltersOptions}
              widgetId={widgetList?.find(widget => widget.widgetId?.startsWith('predictive_analytics_job_performance_table'))?.widgetId}
            />
          </Modal>
        )
      }
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal" onClose={toggleColumnSelection} modalDialogStyle={{ height: "100vh" }}>
            <ColumnSelection
              dimensions={BREAKDOWN_TABLE_COLUMN_DEFAULTS.dimensions}
              metrics={BREAKDOWN_TABLE_COLUMN_DEFAULTS.metrics}
              selections={columnsSelected}
              onSubmit={handleColumnSelection}
              onClose={() => {
                toggleColumnSelection(false)
              }} />
          </Modal>
        )
      }

    </BreakdownTableContainer>
  );
};

export default BreakdownTable;