import React, { useMemo, useState } from "react";

import {
  useReactTable,
  ColumnResizeMode,
  getCoreRowModel,
  ColumnDef,
  flexRender,
} from "@tanstack/react-table";

import { Table } from './styles'

import expand from '../../assets/icons/expand.svg'

const DIMENSIONS = [
  {
    name: "Client",
    props: [
      {
        name: "Client name"
      },
      {
        name: "Client ID"
      }
    ]
  },
  {
    name: "Campaign",
    props: [
      {
        name: "Campaign name"
      },
      {
        name: "Campaign ID"
      }
    ]
  },
  {
    name: "Jobgroup",
    props: [
      {
        name: "Jobgroup name"
      },
      {
        name: "Client ID"
      }
    ]
  },
  {
    name: "Publisher",
    props: [
      {
        name: "Publisher name"
      },
      {
        name: "Publisher ID"
      }
    ]
  },
  {
    name: "Date",
    props: [
      {
        name: "Date wise"
      },
      {
        name: "Week wise ID"
      },
      {
        name: "Month wise"
      }
    ]
  }
]

const METRIC = [
  {
    name: "Clicks",
    props: [
      {
        name: "Sponsored clicks"
      },
      {
        name: "Total clicks"
      }
    ]
  },
  {
    name: "Applies",
    props: [
      {
        name: "Sponsored applies"
      },
      {
        name: "Total applies"
      }
    ]
  },
  {
    name: "Hires",
    props: [
      {
        name: "Sponsored hires"
      },
      {
        name: "Total hires"
      }
    ]
  },
]

const ReportsTable = ({
  data,
  dimensions,
  metrics,
}) => {
  const columns = useMemo(() => {
    if (!dimensions.length || !metrics.length) return []

    return [
      ...dimensions.map((item, index) => ({
        header: item,
        accessorFn: (row) => `${row[item].value}`,
        id: `${item} - ${index}`,
        fixed: "left"
      })),
      ...metrics.map((item, index) => ({
        header: item,
        accessorFn: (row) => `${row[item].value}`,
        id: `${item}-${index}`
      }))
    ]
  }, [dimensions, metrics])


  const table = useReactTable({
    data,
    columns,
    "columnResizeMode": "onChange",
    getCoreRowModel: getCoreRowModel(),
  });

  console.log(dimensions?.includes(table.getHeaderGroups()[0].headers[0].column.columnDef.header))

  return (
    <Table>
      <table
        {...{
          style: {
            width: table.getCenterTotalSize(),
          },
        }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  {...{
                    key: header.id,
                    colSpan: header.colSpan,
                    style: {
                      background: dimensions.includes(header.column.columnDef.header) ? "linear-gradient(0deg, #E8EAF6, #E8EAF6),linear-gradient(0deg, #C1CAFF, #C1CAFF)" : "linear-gradient(0deg, #E0F2F1, #E0F2F1),linear-gradient(0deg, #9EDFDC, #9EDFDC)",
                      fontSize: "0.9rem",
                      fontWeight: "510",
                      color: "#374151",
                      padding: "1rem",
                      textAlign: "left"
                    },
                  }}
                >
                  {
                    header.isPlaceholder
                      ? null
                      : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )
                  }
                  <div
                    {...{
                      onMouseDown: header.getResizeHandler(),
                      onTouchStart: header.getResizeHandler(),
                      className: `resizer ${header.column.getIsResizing() ? "isResizing" : ""}`,
                    }}
                  >
                    {/* <img src={expand} alt="expand" /> */}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td
                  {...{
                    key: cell.id,
                    style: {
                      width: cell.column.getSize(),
                    },
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Table>
  );
}

export default ReportsTable;