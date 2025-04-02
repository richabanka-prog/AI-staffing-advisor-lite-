export const IrisTableStyles = {
  "& .MuiTableContainer-root": {
    borderColor: "coolGray.200",
    "& table": {
      minWidth: "1000px",
      "& .MuiTableCell-root": {
        borderColor: "#EDF2F7 !important", // coolgray200
      },
      "& tbody tr:nth-child(even) td": {
        backgroundColor: "common.white",
      },
      "& th": {
        padding: "8px",
        px: 1.5,
      },
      "& tr": {
        "& th:last-child": {
          borderRight: "none !important",
        },
        "& td:last-child": {
          borderRight: "none !important",
        },
      },
    },
  },
  "& .MuiTableCell-root": {
    padding: "12px 16px",
  },
  "& .MuiTablePagination-root": {
    fontFamily: "San Francisco",
    fontWeight: "400 !important",
    lineHeight: "1.66 !important",
    fontSize: "12px !important",
    color: "plainGray.700",
  },
  "& .MuiTablePagination-selectLabel": {
    fontFamily: "San Francisco",
    fontWeight: "400 !important",
    lineHeight: "1.66 !important",
    fontSize: "12px !important",
    color: "plainGray.700",
  },
  "& .MuiTablePagination-select": {
    fontFamily: "San Francisco",
    fontWeight: "400 !important",
    lineHeight: "1.66 !important",
    fontSize: "12px !important",
    color: "plainGray.700",
  },
  "& .MuiTablePagination-displayedRows": {
    fontFamily: "San Francisco",
    fontWeight: "400 !important",
    lineHeight: "1.66 !important",
    fontSize: "12px !important",
    color: "plainGray.700",
  },
};
