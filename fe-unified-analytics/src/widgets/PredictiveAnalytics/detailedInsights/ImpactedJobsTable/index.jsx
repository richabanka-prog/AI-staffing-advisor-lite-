import React, { useMemo, useState, useEffect, useRef, useCallback } from "react";

import {
  ImpactedJobsContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
  SubHeaderContainer,
  ButtonsContainer,
  PerformanceButtonContainer,
  Note,
} from "./styles";

import DataTable from "../../../../pages/PredictiveAnalytics/UAComponents/SADataTable";
import Pagination from "../../../../components/common/Pagination";
import SearchBox from "../../../../components/common/SearchBox";
import Title from "../../../../components/common/Title";
import Icon from "../../../../components/common/Icon";
import Modal from "../../../../components/common/Modal";
import ColumnSelection from "../../../../pages/PredictiveAnalytics/UAComponents/SAColumnSelection";
import PerformanceFilters from "./PerformanceFilters";
import IssuesFilter from "./IssuesFilter";

import {
  getColumnsFromSelections,
  getUniqueIssuesFromData,
  IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS,
  IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS,
  JOB_FILTERS,
  parseColumnOrderByColumns,
  parsePinnedColumns,
  SORTABLE_COLUMNS,
  getFieldsFromSelections,
} from "./helpers";
import DownloadReport from "./DownloadReport";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { useGlobalFiltersStore } from "../../../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { Box, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";
import { useFetchWidgetData } from "../../../../api/common";
import { buildPayload } from "../../../../pages/PredictiveAnalytics/pages/DetailedInsights/helpers";

const DEFAULT_PAGE_SIZE = 10;

const ImpactedJobs = ({
  config,
  searchedTableText,
  setSearchedTableText,
  insight,
  widgetId,
  reportsWidgetId,
  onOrderClick,
}) => {
  const [impactedPage, setImpactedPage] = useState(1);
  const [allOrdersPage, setAllOrdersPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false);
  const [isDownloadReportOpen, toggleDownloadReport] = useState(false);
  const [columnSelections, setColumnSelections] = useState(IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS);
  const [selectedFilter, setSelectedFilter] = useState(JOB_FILTERS[0]);
  const [showBackfill, toggleBackfill] = useState(false);
  const [pinnedColumns, setPinnedColumns] = useState([]);
  const [selectedIssues, setSelectedIssues] = useState([]);

  const [debouncedSearchText, setDebouncedSearchText] = useState(searchedTableText || "");
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("DESC");

  const handleSortingChange = useCallback((sortingState) => {
    if (sortingState.length > 0) {
      const { id, desc } = sortingState[0];
      try {
        const col = JSON.parse(id);
        const apiSortKey = SORTABLE_COLUMNS[col.name];
        if (apiSortKey) {
          setSortBy(apiSortKey);
          setSortOrder(desc ? "DESC" : "ASC");
          setImpactedPage(1);
          setAllOrdersPage(1);
        }
      } catch {
        /* ignore parse errors */
      }
    } else {
      setSortBy("");
      setSortOrder("DESC");
      setImpactedPage(1);
      setAllOrdersPage(1);
    }
  }, []);

  const isImpactedSelected = selectedFilter?.key === "Impacted orders";
  const activePage = isImpactedSelected ? impactedPage : allOrdersPage;
  const setActivePage = isImpactedSelected ? setImpactedPage : setAllOrdersPage;

  // Debounce search text — 400ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchedTableText);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchedTableText]);

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const issuesFilterStr = selectedIssues.length ? selectedIssues.join(", ") : "";

  const commonFilters = {
    insightId: insight?.ID,
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
    [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: globalFilters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
    searchFilter: debouncedSearchText || "",
    ...(issuesFilterStr && { issuesFilter: issuesFilterStr }),
    pageSize,
  };

  const {
    data: { data: { data: impactedData = [] } = {} } = {},
    isPending: isImpactedPending,
    isFetching: isImpactedFetching,
  } = useFetchWidgetData(
    buildPayload({
      widgetId,
      filters: { ...commonFilters, orderParam: "affected^_orders", pageNumber: impactedPage },
      sortBy,
      sortOrder,
    })
  );

  const {
    data: { data: { data: allOrdersData = [] } = {} } = {},
    isPending: isAllPending,
    isFetching: isAllFetching,
  } = useFetchWidgetData(
    buildPayload({
      widgetId,
      filters: { ...commonFilters, orderParam: "all^_orders", pageNumber: allOrdersPage },
      sortBy,
      sortOrder,
    })
  );

  const tableData = isImpactedSelected ? impactedData || [] : allOrdersData || [];
  const isTableLoading = isImpactedSelected ? isImpactedPending : isAllPending;
  const isTableFetching = isImpactedSelected ? isImpactedFetching : isAllFetching;

  const issueOptions = useMemo(() => {
    const combined = [...(impactedData || []), ...(allOrdersData || [])];
    return getUniqueIssuesFromData(combined);
  }, [impactedData, allOrdersData]);

  const impactedCountRef = useRef(0);
  const allOrdersCountRef = useRef(0);

  if (!isImpactedFetching) {
    impactedCountRef.current = impactedData?.[0]?.["Total Count"] ?? 0;
  }
  if (!isAllFetching) {
    allOrdersCountRef.current = allOrdersData?.[0]?.["Total Count"] ?? 0;
  }

  const impactedTotalCount = impactedCountRef.current;
  const allOrdersTotalCount = allOrdersCountRef.current;
  const totalCount = isImpactedSelected ? impactedTotalCount : allOrdersTotalCount;
  const pageCount = Math.ceil(totalCount / pageSize) || 1;

  const columns = useMemo(() => {
    if (!config) return [];
    return getColumnsFromSelections({
      data: tableData,
      source: config,
      selections: columnSelections,
      showBackfill,
      toggleBackfill,
      onOrderClick,
    });
  }, [tableData, config, columnSelections, showBackfill, toggleBackfill, onOrderClick]);

  const columnsSelected = useMemo(() => {
    if (!columnSelections) {
      const defaultDimensions = IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.dimensions;
      let defaultMetrics = IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.metrics.map((item) => ({
        ...item,
        options: item.options.map((opt) => ({ ...opt, id: JSON.stringify(opt) })),
      }));

      return {
        dimensions: defaultDimensions,
        metrics: defaultMetrics,
        order: parseColumnOrderByColumns({
          dimensions: defaultDimensions,
          metrics: defaultMetrics,
        }),
      };
    }
    const selectedDimensions =
      columnSelections.dimensions || IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.dimensions;
    let selectedMetrics =
      columnSelections.metrics || IMPACTED_JOBS_TABLE_DEFAULT_SELECTIONS.metrics;
    return {
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: parseColumnOrderByColumns({
        dimensions: selectedDimensions,
        metrics: selectedMetrics,
        order: columnSelections?.order,
      }),
    };
  }, [columnSelections]);

  const handleColumnSelection = (selections) => {
    setColumnSelections(selections);
    toggleColumnSelection(false);
  };

  const tableFilters = useMemo(() => {
    return JOB_FILTERS.map((filter) => ({
      ...filter,
      count: filter.key === "Impacted orders" ? impactedTotalCount : allOrdersTotalCount,
    }));
  }, [impactedTotalCount, allOrdersTotalCount]);

  useEffect(() => {
    setImpactedPage(1);
    setAllOrdersPage(1);
  }, [debouncedSearchText, pageSize, selectedIssues]);

  return (
    <ImpactedJobsContainer>
      <Header>
        <TitleContainer>
          <Title text={config?.title || "Impacted orders table"} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              backgroundColor: "info.lighter",
              p: 1,
              borderRadius: "8px",
            }}
          >
            <InfoOutlinedIcon sx={{ fontSize: "16px", color: "info.main" }} />
            <Typography variant="body1Regular" color="info.main">
              Table shows the latest order data and is not affected by date filters
            </Typography>
          </Box>
        </TitleContainer>
        <SubHeaderContainer>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flex: 1,
            }}
          >
            <IssuesFilter
              selectedIssues={selectedIssues}
              onApply={setSelectedIssues}
              issueOptions={issueOptions}
            />
            <SearchBox
              placeholder={"Search by order title, order id, location, category, etc"}
              value={searchedTableText}
              clearIcon={true}
              autoFocus={false}
              onChange={setSearchedTableText}
              searchBoxContainerStyle={{
                borderRadius: "8px",
              }}
            />
          </div>
          <PerformanceButtonContainer>
            <PerformanceFilters
              options={tableFilters}
              selected={selectedFilter}
              onChange={setSelectedFilter}
            />
            <ButtonsContainer>
              <Icon
                name="columns"
                onClick={() => toggleColumnSelection(true)}
                style={{ cursor: "pointer" }}
              />
              <Icon
                name="download-dark"
                onClick={() => toggleDownloadReport(true)}
                style={{ cursor: "pointer" }}
              />
            </ButtonsContainer>
          </PerformanceButtonContainer>
        </SubHeaderContainer>
      </Header>
      {!!columns?.length && (
        <TableContainer>
          {!isTableLoading && !isTableFetching && !tableData?.length ? (
            <EmptyStateWithSVG
              text="No orders found"
              subtext="Try adjusting your search or filters to find what you're looking for."
            />
          ) : (
            <DataTable
              data={isTableFetching ? [] : tableData}
              columns={columns}
              headerOptionsEnabled={false}
              isLoading={isTableLoading || isTableFetching}
              pinnedColumns={parsePinnedColumns(columnsSelected)}
              onPinnedColumnsChange={setPinnedColumns}
              onSortingChange={handleSortingChange}
            />
          )}
        </TableContainer>
      )}
      {totalCount > 0 && (
        <PaginationContainer>
          <Note>
            {`Showing ${(activePage - 1) * pageSize + 1}-${Math.min(activePage * pageSize, totalCount)} of ${totalCount} records.`}
          </Note>
          <Pagination pageCount={pageCount} currentPage={activePage} onPageChange={setActivePage} />
        </PaginationContainer>
      )}
      {isDownloadReportOpen && (
        <Modal
          position="center"
          className="DownloadReportModal"
          onClose={toggleDownloadReport}
          modalDialogStyle={{ height: "100vh" }}
        >
          <DownloadReport
            filters={globalFilters}
            insight={insight}
            onClose={() => toggleDownloadReport(false)}
            type={selectedFilter}
            widgetId={reportsWidgetId}
            fields={getFieldsFromSelections(columnSelections)}
          />
        </Modal>
      )}
      {isColumnSelectionOpen && (
        <Modal
          position="center"
          className="ColumnSelectionModal"
          onClose={toggleColumnSelection}
          modalDialogStyle={{ height: "100vh" }}
        >
          <ColumnSelection
            dimensions={IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.dimensions}
            metrics={IMPACTED_JOBS_TABLE_COLUMN_DEFAULTS.metrics}
            selections={columnsSelected}
            onSubmit={handleColumnSelection}
            maxPinnedColumns={2}
            onClose={() => {
              toggleColumnSelection(false);
            }}
          />
        </Modal>
      )}
    </ImpactedJobsContainer>
  );
};

export default ImpactedJobs;
