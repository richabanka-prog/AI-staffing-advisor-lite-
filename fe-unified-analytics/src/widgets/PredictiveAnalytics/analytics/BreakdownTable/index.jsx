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
  const [pageCount, setPageCount] = useState(0)
  const [searchText, setSearchText] = useState("")
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [isDownloadReportOpen, toggleDownloadReport] = useState(false)
  const [columnSelections, setColumnSelections] = useState(BREAKDOWN_TABLE_DEFAULT_SELECTIONS)
  const [showBackfill, setShowBackfill] = useState(false)
  const [pinnedColumns, setPinnedColumns] = useState([])
  const [searchApiEnabled, toggleSearchApi] = useState(false)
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
    isPending: isDetailedInsightsTableLoading
  } =
    useFetchWidgetData(buildPayload({
      widgetId,
      advancedFilterOptions: advancedFiltersOptions,
      filters: combinedFilters,
      enabled: searchApiEnabled,
      searchText
    }));

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    const localResults = data.filter(
      (item) =>
        item?.["Job Title"]?.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.["Job Category"]?.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.["Job ID"]?.toLowerCase().includes(searchText.toLowerCase())
    );
    if (!localResults?.length) return table;
    return localResults;
  }, [JSON.stringify(data), searchText, JSON.stringify(table)]);


  const columns = useMemo(() => {
    if (!config) return []
    return getColumnsFromSelections({ data, config, source: filters?.source, selections: columnSelections, showBackfill, toggleBackfill: setShowBackfill });
  }, [data, config, filters?.source, columnSelections, showBackfill]);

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
    // Use the actual columnSelections instead of defaults
    const selectedDimensions = columnSelections.dimensions || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.dimensions
    let selectedMetrics = columnSelections.metrics || BREAKDOWN_TABLE_DEFAULT_SELECTIONS.metrics
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: parseColumnOrderByColumns({ dimensions: selectedDimensions, metrics: selectedMetrics, order: columnSelections?.order })
    }
  }, [columnSelections])

  useEffect(() => {
    if (!!searchText && !filteredData?.length) {
      toggleSearchApi(true)
    } else {
      toggleSearchApi(false)
    }
  }, [searchText, JSON.stringify(filteredData)])

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  const totalRows = data?.[0]?.["Row Count"] || 0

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
              data={filteredData || []}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              isLoading={isDetailedInsightsTableLoading}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
              pinnedColumns={parsePinnedColumns(columnsSelected)}
              onPinnedColumnsChange={setPinnedColumns}
              emptyStateWithSVG={true}
            />
          </TableContainer>
        )
      }
      {
        (pageCount > 1 && !!data?.length) && (
          <PaginationContainer>
            <Note>
              <strong>Note : </strong>
              {`Showing the first ${totalRows > 500 ? 500 : totalRows} out of ${totalRows} records. Download the report to see all records.`}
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