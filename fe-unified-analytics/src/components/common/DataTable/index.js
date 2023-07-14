import React, { useEffect, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel
} from "@tanstack/react-table";

import { TableContainer } from './styles'

import Th from "../Th";
import Td from "../Td";

const DataTable = ({
  data,
  columns: cols,
  searchText,
  page,
  onPageChange
}) => {
  const [columns, setColumns] = useState([])
  const [sorting, setSorting] = useState([])

  const table = useReactTable({
    data,
    columns,
    columnResizeMode: "onChange",
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      globalFilter: searchText,
      sorting
    },
    onSortingChange: setSorting,
  });

  const handleOptionSelect = (id, opt) => {
    switch (opt.title) {
      case "Freeze":
        onPinColumn(id)
    }
  }

  const onPinColumn = (id, isPinned = true) => {
    console.log({ id, columns })
    const newCols = columns.map((col) => {
      if (col.id === id) {
        return {
          ...col,
          isPinned,
        };
      }
      return col;
    });

    newCols.sort((a, b) => {
      const aPinned = a.isPinned ? 1 : 0;
      const bPinned = b.isPinned ? 1 : 0;
      return bPinned - aPinned;
    });
    setColumns([...newCols]);
  };

  const getLeftStickyPos = (index) => {
    if (!index) return 0;

    const prevColumnsTotalWidth = columns
      .slice(0, index)
      .reduce((curr, column) => {
        return curr + column.width;
      }, 0);
    return prevColumnsTotalWidth;
  };

  useEffect(() => {
    table.setPageIndex(page - 1)
  }, [page])

  useEffect(() => {
    setColumns(cols)
  }, [cols])

  console.log(table.getRowModel().rows[0].getVisibleCells(), columns)
  return (
    <TableContainer>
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
              {headerGroup.headers.map((header, index) => (
                <th
                  {...{
                    key: header.id,
                    colSpan: header.colSpan,
                    style: {
                      border: "1px solid #CBD5E0",
                      background: columns[index].backgroundColor,
                      left: getLeftStickyPos(index),
                      position: columns.find(col => col.id === header.id).isPinned ? "sticky" : "static"
                    },
                  }}
                >
                  <Th header={header} render={flexRender} onOptionSelect={(opt) => handleOptionSelect(header.id, opt)} isPinned={columns.find(col => col.id === header.id).isPinned} />
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <Td
                  {...{
                    key: cell.id,
                    style: {
                      width: cell.column.getSize(),
                      left: getLeftStickyPos(columns.findIndex(col => col.id === cell.column.id)),
                      position: columns.find(col => col.id === cell.column.id)?.isPinned ? "sticky" : "static"
                    },
                    isPinned: columns.find(col => col.id === cell.column.id)?.isPinned
                  }}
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
}

export default DataTable;
