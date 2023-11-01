import React, { useEffect, useMemo } from "react";

import { JobSponsorshipContainer } from "./styles";

import DataTable from "../../../components/common/DataTable";
import ReportsLoader from "../../../components/common/ReportsLoader";

import { JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER } from "../../../constants/AppRoutes";
import { useFetchJobSponsorshipData } from "../../../api/reports";
import { formatUAData } from "../../../utils/helpers";
import { buildPayload, parseLookerFilters } from "./helpers";

const JobSponsorshipReport = ({
  lookFilters,
  advancedFilters,
  isDownloading,
  onLoad,
  onDownload,
}) => {
  const { data: { data = [] } = {}, isLoading } = useFetchJobSponsorshipData(
    buildPayload(lookFilters, advancedFilters),
    parseLookerFilters(lookFilters, advancedFilters)
  );

  const columns = useMemo(() => {
    const columns = {
      dimensions: [
        {
          label: "Event Date",
          dataTargetKey: "job_count_at_entity_level.event_date",
        },
      ],
      metrics: [
        {
          label: "Sponsored Jobs Count",
          dataTargetKey: "job_count_at_entity_level.sponsored_jobs_count",
        },
        {
          label: "Total Jobs Count",
          dataTargetKey: "job_count_at_entity_level.total_jobs_count",
        },
      ],
    };

    return [
      ...columns.dimensions.map((item) => ({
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
          return formatted;
        },
        sortingFn: "alphanumeric",
      })),
      ...columns.metrics.map((item, index) => ({
        header: <div style={{ textAlign: "right", flex: 1 }}>{item.label}</div>,
        accessorFn: (row) => row[item.dataTargetKey] || "",
        id: `${JSON.stringify(item)}`,
        backgroundColor:
          "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
        cell: (cell) => {
          const formatted = `${formatUAData({
            value: cell.getValue(),
            column: columns.metrics[index].label,
            placeholder: "-",
            type: "standard",
          })}`;
          return <div style={{ textAlign: "right" }}>{formatted}</div>;
        },
        sortingFn: "alphanumeric",
      })),
    ];
  }, []);

  useEffect(() => {
    window.dataLayer.push({
      event: "pageview",
      page: `reports/${JOB_SPONSORSHIP_REPORT_ROUTE_IDENTIFIER}`,
    });
  }, []);

  useEffect(() => {
    onLoad(isLoading);
  }, [isLoading, onLoad]);

  return (
    <JobSponsorshipContainer>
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
          className="CampaignPerformanceTable"
        />
      )}
    </JobSponsorshipContainer>
  );
};

export default JobSponsorshipReport;
