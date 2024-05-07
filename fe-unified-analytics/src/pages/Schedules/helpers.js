import React from 'react';

import { ReportName, ReportType, TableText } from './styles';

import Badge from './Badge';
import Action from './Action';
import Loader from '../../components/common/Loader';

import { getFiltersFromQueryString, getReadableCronDescription, searchHierarchyData } from '../../utils/helpers';
import { getStateFromCronExpression } from '../../components/ScheduleReport/ScheduleReportForm/helpers';
import Selection from './Selection';

export const TITLE_TEXT = "Scheduled Reports"
export const SUBTITLE_TEXT = "This view will be saved with all the filters applied throughout the main dashboard"

export const getColumns = ({
  hierarchyData,
  dashboards,
  handleOptionSelect,
  isDeleting,
  scheduleToDelete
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
        <ReportType>{Object.values(dashboards || {})?.find(item => item.id === cell.getValue().type) ? "Analytics" : "Reports"}</ReportType>
      </div>
    },
    {
      name: "Selection",
      accessorFn: (row) => row,
      cellProcessor: (cell) => {
        // const filters = getFiltersFromQueryString(cell.getValue())
        // const selection = searchHierarchyData(
        //   hierarchyData,
        //   filters
        // );
        // const selectionText = Object.values(selection?.name || {})?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""
        return <Selection schedule={cell.getValue()} />
      }
    },
    {
      name: "Scheduled",
      accessorFn: (row) => row["crontab"],
      cellProcessor: (cell) => <TableText>{`${getStateFromCronExpression(cell.getValue())?.recurrence.name}. ${getReadableCronDescription(cell.getValue())}`}</TableText>
    },
    {
      name: "Action",
      accessorFn: () => "",
      cellProcessor: (cell) => {
        const row = cell.row.original
        if (isDeleting && scheduleToDelete.id === row.id) return <Loader size="small" height="32" width="32" />
        return <Action onSelect={(opt) => handleOptionSelect(opt, row)} />
      }
    }
  ]
}