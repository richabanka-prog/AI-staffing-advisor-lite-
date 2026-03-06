import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";
import { compareAsc, parse } from "date-fns";

import { EmptyContainer, TableContainer, Thead } from './styles'
import Th from "../Th";
import Td from "../Td";
import EmptyText from '../EmptyText';
import Loader from '../Loader';
import useInfiniteScroll from './useInfiniteScroll';

import { DATE_SORT_TYPES } from "../../../constants/ReportsConstants";
import EmptyStateWithSVG from "../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const DataTable = ({
  data,
  columns: cols,
  searchText = "",
  page,
  pageSize = 10,
  pinnedColumns = [],
  className,
  sortingEnabled = true,
  onPageCountChange,
  onPinnedColumnsChange,
  tableContainerStyle = {},
  tableAdditionalWidth = 0,
  isLoading = false,
  emptyStateWithSVG = false,
  enableResizing = false,
  enableInfiniteScroll = false,
  infiniteScrollThreshold = 100,
  initialRowsToShow = 25,
  rowsToLoadOnScroll = 10,
}) => {
  const [sorting, setSorting] = useState([]);
  const [columnPinning, setColumnPinning] = useState({ left: pinnedColumns, right: [] });
  const tableContainerRef = useRef(null);
  const pageCountRef = useRef(null);
  const onPageCountChangeRef = useRef(onPageCountChange);
  onPageCountChangeRef.current = onPageCountChange;

  useEffect(() => {
    if (!!pinnedColumns?.length) setColumnPinning({ left: pinnedColumns, right: [] });
  }, [pinnedColumns]);

  const handleColumnPinningChange = useCallback((updater) => {
    setColumnPinning((currentPinning) => {
      const newPinning = updater instanceof Function ? updater(currentPinning) : updater;
      onPinnedColumnsChange?.(newPinning.left);
      return newPinning;
    });
  }, [onPinnedColumnsChange]);

  const table = useReactTable({
    data,
    columns: cols,
    enableColumnResizing: enableResizing,
    columnResizeMode: "onChange",
    columnResizeDirection: "ltr",
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    ...(!enableInfiniteScroll && { getPaginationRowModel: getPaginationRowModel() }),
    getSortedRowModel: getSortedRowModel(),
    sortDescFirst: true,
    state: {
      globalFilter: searchText,
      sorting,
      columnPinning,
      ...(!enableInfiniteScroll && {
        pagination: {
          pageSize,
          pageIndex: (page ?? 1) - 1,
        },
      }),
    },
    onSortingChange: setSorting,
    onColumnPinningChange: handleColumnPinningChange,
    sortingFns: {
      dateSortingFn: (rowA, rowB, columnId) => {
        const { key, sortType } = JSON.parse(columnId);
        if (!sortType) return 0;
        try {
          switch (sortType) {
            case DATE_SORT_TYPES.DAY: {
              const valueA = parse(rowA.original[key], "MM/dd/yyyy", new Date());
              const valueB = parse(rowB.original[key], "MM/dd/yyyy", new Date());
              return compareAsc(valueA, valueB);
            }
            case DATE_SORT_TYPES.WEEK: {
              const valueA = parse(rowA.original[key].split(" - ")[0], "MM/dd/yyyy", new Date());
              const valueB = parse(rowB.original[key].split(" - ")[0], "MM/dd/yyyy", new Date());
              return compareAsc(valueA, valueB);
            }
            case DATE_SORT_TYPES.MONTH: {
              const valueA = parse(rowA.original[key], "MMM", new Date());
              const valueB = parse(rowB.original[key], "MMM", new Date());
              return compareAsc(valueA, valueB);
            }
            default: {
              return 0;
            }
          }
        } catch (error) {
          console.error("Error parsing date:", error);
          return 0;
        }
      },
      withdrawnSortingFn: (rowA, rowB) => {
        const rowAStages = JSON.parse(rowA.original["Funnel Stages"])
        const rowBStages = JSON.parse(rowB.original["Funnel Stages"])
        const exp1 = rowAStages?.["Original Withdrawn"] || 0
        const exp2 = rowBStages?.["Original Withdrawn"] || 0
        return exp1 - exp2
      }
    }
  });

  const allRows = table.getRowModel().rows;

  const { visibleData: visibleRows } = useInfiniteScroll({
    data: allRows,
    enabled: enableInfiniteScroll,
    containerRef: tableContainerRef,
    initialRows: initialRowsToShow,
    rowsPerLoad: rowsToLoadOnScroll,
    threshold: infiniteScrollThreshold,
  });

  const rows = enableInfiniteScroll ? visibleRows : allRows;

  useEffect(() => {
    if (!enableInfiniteScroll && page != null) {
      table.setPageIndex(page - 1);
    }
  }, [page, enableInfiniteScroll]);

  useEffect(() => {
    if (enableInfiniteScroll || !onPageCountChangeRef.current) return;
    const count = table.getPageCount();
    if (count !== pageCountRef.current) {
      pageCountRef.current = count;
      onPageCountChangeRef.current?.(count);
    }
  }, [table.getPageCount(), enableInfiniteScroll]);

  const getPinningStyles = (column, isHeader = false) => {
    const isPinned = column.getIsPinned();
    if (!isPinned) {
      return { position: 'relative', zIndex: isHeader ? 'initial' : 1 };
    }
    return {
      position: 'sticky',
      left: `${column.getStart('left')}px`,
      zIndex: isHeader ? 4 : 2,
      boxShadow: column.getIsLastColumn('left') ? '4px 0 8px -2px rgba(0, 0, 0, 0.08)' : undefined,
    };
  };

  return (
    <TableContainer ref={tableContainerRef} className={className || ""} style={tableContainerStyle}>
      <table style={{ width: table.getCenterTotalSize() + tableAdditionalWidth, border: "none" }}>
        <Thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header, index, headers) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  style={{
                    width: header.getSize(),
                    border: "1px solid #EDF2F7",
                    borderLeft: "none",
                    borderRight: index === headers.length - 1 ? "none" : "1px solid #EDF2F7",
                    background: header.column.columnDef.backgroundColor,
                    overflow: "visible",
                    ...getPinningStyles(header.column, true),
                  }}
                >
                  <Th
                    header={header}
                    infoText={cols[index]?.infoText}
                    isLastHeaderColumn={index === headers.length - 1}
                    render={flexRender}
                    sortingEnabled={sortingEnabled}
                    isPinned={!!header.column.getIsPinned()}
                    align={header.column.columnDef.align}
                  />
                  {enableResizing && (
                    <div
                      onDoubleClick={() => header.column.resetSize()}
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`resizer ${table.options.columnResizeDirection || 'ltr'} ${header.column.getIsResizing() ? 'isResizing' : ''}`}
                      style={{
                        transform: table.options.columnResizeMode === 'onEnd' && header.column.getIsResizing()
                          ? `translateX(${(table.options.columnResizeDirection === 'rtl' ? -1 : 1) * (table.getState().columnSizingInfo.deltaOffset ?? 0)}px)`
                          : '',
                      }}
                    />
                  )}
                </th>
              ))}
            </tr>
          ))}
        </Thead>
        <tbody>
          {isLoading && !rows.length && (
            <tr>
              <td colSpan={cols.length}>
                <EmptyContainer><Loader size="small" /></EmptyContainer>
              </td>
            </tr>
          )}
          {!rows.length && !isLoading && (
            <tr>
              <td colSpan={cols.length}>
                {emptyStateWithSVG ? <EmptyContainer>
                  <EmptyStateWithSVG />
                </EmptyContainer>
                  :
                  <EmptyContainer>
                    <EmptyText />
                  </EmptyContainer>}
              </td>
            </tr>
          )}
          {rows.map((row, rowIndex) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell, index, self) => (
                <Td
                  key={cell.id}
                  style={{
                    width: cell.column.getSize(),
                    borderRight: index === self.length - 1 ? "none" : "1px solid #EDF2F7",
                    overflow: "hidden",
                    ...getPinningStyles(cell.column, false),
                  }}
                  isPinned={!!cell.column.getIsPinned()}
                  isLast={index === self.length - 1}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </TableContainer>
  );
};

export default DataTable;
