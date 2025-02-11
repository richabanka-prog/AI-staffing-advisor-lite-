export const tableHeaderArr = [
  {
    field: "name",
    headerName: "Customer - brand name",
    type: "link",
    isSortable: false,
    isSticky: true,
    emptyCellText: "NA",
    meta: { urlField: "link", isOpenInNewTab: true },
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      // boxShadow: "0px -1px 0px 0px #CBD5E0 inset",
      borderRight: "1px solid",
      padding: "16px",
    },
    subHeadSXProps: {
      height: "10px",
      borderColor: "coolGray.400",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      // boxShadow: "0px -1px 0px 0px #CBD5E0 inset",
      borderRight: "1px solid",
    },
  },
  {
    field: "createdOn",
    headerName: "Creation time",
    type: "date",
    isSortable: false,
    isSticky: false,
    emptyCellText: "N/A",
    meta: {
      chipVariant: "filled",
    },
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      // boxShadow: "0px -1px 0px 0px #CBD5E0 inset",
      borderRight: "1px solid",
    },
    subHeadSXProps: {
      height: "10px",
      borderColor: "coolGray.400",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      // boxShadow: "0px -1px 0px 0px #CBD5E0 inset",
      borderRight: "1px solid",
    },
  },
];
