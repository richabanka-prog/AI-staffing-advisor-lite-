import React, { useEffect, useMemo } from "react";

import { EventReportContainer } from "./styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";

import { EVENT_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchEventReportData } from "../../../api/reports";
import { formatUAData } from "../../../utils/helpers";
import { buildPayload, parseLookerFilters } from "./helpers";

const EventReport = ({
  lookFilters,
  advancedFilters,
  columnSelections,
  pinnedColumns,
  isDownloading,
  onPinnedColumnsChange,
  onLoad,
  onDownload,
}) => {
  const { data: { data = [] } = {}, isLoading } = useFetchEventReportData(
    buildPayload(lookFilters, columnSelections, advancedFilters),
    parseLookerFilters(lookFilters, columnSelections, advancedFilters)
  );

  const columns = useMemo(() => {
    if (!columnSelections?.dimensions || !columnSelections?.metrics) return [];

    const dimensions = columnSelections.dimensions.flatMap((item) =>
      item.options.map((opt) => ({ label: opt.name, dataTargetKey: opt.key }))
    );
    const metrics = columnSelections.metrics.map((item) => ({
      label: item.name,
      dataTargetKey: item.key,
    }));

    return [
      ...dimensions.map((item, index) => ({
        header: item.label,
        accessorFn: (row) => row[item.dataTargetKey],
        id: `${JSON.stringify(item)}`,
        backgroundColor:
          "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)",
        cell: (cell) => {
          const formatted = `${formatUAData({
            value: cell.getValue(),
            column: cell.column.columnDef.header,
            placeholder: "-",
            type: "standard",
          })}`;
          if (typeof cell.getValue() === "number") {
            return <div style={{ textAlign: "right" }}>{formatted}</div>;
          }
          return index === 0 || index === 1 ? (
            <div style={{ minWidth: "16rem", wordBreak: "break-word" }}>
              {formatted}
            </div>
          ) : (
            formatted
          );
        },
        sortingFn: "alphanumeric",
      })),
      ...metrics.map((item, index) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor:
          "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({
            value: cell.getValue(),
            column: metrics[index].label,
            placeholder: "-",
            type: "standard",
          })}`;
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        sortingFn: "alphanumeric",
      })),
    ];
  }, [columnSelections]);

  useEffect(() => {
    // Push a page view event to the data layer
    window.dataLayer.push({
      event: "pageview",
      page: `reports/${EVENT_REPORT_ROUTE_IDENTIFIER}`,
    });
  }, []);

  useEffect(() => {
    onLoad(isLoading);
  }, [isLoading]);

  useEffect(() => {
    function listener(event) {
      console.log("Event table event", event);
      if (event.data?.type === "reportLoaded") {
        console.log("Event report loaded", event.data);
        // toggleLookSetup(true)
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    };
  }, []);

  return (
    <EventReportContainer>
      {isLoading && (
        <ReportsLoader
          isDownloading={isDownloading}
          isLoading={isLoading}
          onDownload={onDownload}
        />
      )}
      {!isLoading && !!columns?.length && (
        <DataTable
          data={data}
          columns={columns}
          pinnedColumns={pinnedColumns}
          className="EventReportTable"
          onPinnedColumnsChange={onPinnedColumnsChange}
        />
      )}
    </EventReportContainer>
  );
};

export default EventReport;
