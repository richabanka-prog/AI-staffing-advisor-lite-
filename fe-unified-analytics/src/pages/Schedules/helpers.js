import React from 'react';

import { ReportName, ReportType, TableText } from './styles';

import Badge from './Badge';
import Action from './Action';

export const TITLE_TEXT = "Scheduled Reports"
export const SUBTITLE_TEXT = "This view will be saved with all the filters applied throughout the main dashboard"

export const getColumns = ({
  handleOptionSelect
}) => {
  return [
    {
      name: "Status",
      accessorFn: (row) => row["status"],
      cellProcessor: (cell) => <Badge type={cell.getValue()} />
    },
    {
      name: "Report name",
      accessorFn: (row) => ({ name: row["name"], type: row["lookml_dashboard_id"] }),
      cellProcessor: (cell) => <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
        <ReportName>{cell.getValue().name}</ReportName>
        <ReportType>{cell.getValue().type}</ReportType>
      </div>
    },
    {
      name: "Selection",
      accessorFn: (row) => row["filters_string"],
      cellProcessor: (cell) => <TableText>{cell.getValue()}</TableText>
    },
    {
      name: "Scheduled",
      accessorFn: (row) => row["crontab"],
      cellProcessor: (cell) => <TableText>{cell.getValue()}</TableText>
    },
    {
      name: "Action",
      accessorFn: () => "",
      cellProcessor: () => <Action onSelect={handleOptionSelect} />
    }
  ]
}