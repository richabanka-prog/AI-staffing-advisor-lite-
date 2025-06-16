import { IrisTooltip } from "@joveo/react-iris";
import { Box, Typography } from "@mui/material";

export const tableColumnsCampaign = [
  {
    field: "campaignName",
    headerName: (
      <Box sx={{ padding: "6px 0px 6px 0px" }}>
        <Typography variant="body1SemiBold" color="text.darker">
          Campaign name
        </Typography>
      </Box>
    ),
    type: "custom",
    subHeaderField: "campaignName",
    emptyCellText: "N/A",
    isSticky: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      boxShadow: "5px 0 10px -5px  #0000001A",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      color: "text.darker",

      // borderRadius: "8px 0 0 0",
    },
    subHeadSXProps: {
      boxShadow: "5px 0 10px -5px   #0000001A",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box>
        <Typography variant="body1Medium" color="text.darker">
          Total
        </Typography>
      </Box>
    ),
    customComponent: (row) => (
      <IrisTooltip title={row.campaignName}>
        <Typography
          variant="body1Medium"
          color="text.darker"
          sx={{
            width: "380px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {row.campaignName}
        </Typography>
      </IrisTooltip>
    ),
  },
  {
    field: "budgetAllocated",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Spend
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.budgetAllocated ?? "N/A"}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    isSortable: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      whiteSpace: "nowrap",
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      color: "text.darker",
      textAlign: "right",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {summary.budgetAllocated ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedApplies",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Expected applies
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedApplies}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedApplies",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      whiteSpace: "nowrap",
      color: "text.darker",
      textAlign: "right",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    isSortable: true,
    customSubHeaderComponent: (summary) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {summary.expectedApplies ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedCPA",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Expected CPA
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedCPA ?? "N/A"}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedCPA",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      whiteSpace: "nowrap",
      textAlign: "right",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    isSortable: true,
    customSubHeaderComponent: (summary) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {summary.expectedCPA ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "totalJobs",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Total jobs
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.totalJobs}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "totalJobs",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      whiteSpace: "nowrap",
      color: "text.darker",
      textAlign: "right",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    isSortable: true,
    customSubHeaderComponent: (summary) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {summary.totalJobs ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "originalJobs",
    headerName: (
      <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <IrisTooltip
          title={
            <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <Typography variant="body2Regular" color="text.dark">
                Original Jobs: Jobs from the original feed without title or
                location changes
              </Typography>
              <Typography variant="body2Regular" color="text.dark">
                Expanded Jobs: AI-expanded jobs with optimised titles / broader
                locations
              </Typography>
            </Box>
          }
        >
          <Typography
            variant="body1SemiBold"
            color="text.darker"
            sx={{
              textDecoration: "underline",
              textUnderlineOffset: "4px",
              textDecorationColor: "#A0AEC0",
              textDecorationStyle: "dotted",
              textWrap: "nowrap",
            }}
          >
            Original Jobs
          </Typography>
        </IrisTooltip>
        <Typography
          variant="body2Medium"
          color="text.dark"
          sx={{
            textDecoration: "underline",
            textUnderlineOffset: "4px",
            textDecorationColor: "#A0AEC0",
            textDecorationStyle: "dotted",
            textWrap: "nowrap",
          }}
        >
          Expanded Jobs
        </Typography>
      </Box>
    ),
    type: "custom",
    emptyCellText: "N/A",
    subHeaderField: "originalJobs",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
      padding: "9px 12px 9px 12px !important",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "9px 12px 9px 12px !important",
      textAlign: "right",
      // borderRadius: "0 8px 0 0",
    },
    subHeadSXProps: {
      padding: "9px 12px 9px 12px !important",
      textAlign: "right",
    },
    customComponent: (row) => (
      <Box>
        <Typography variant="body1Medium" color="text.darker">
          {row.originalJobs}
        </Typography>
        <Typography variant="body2Regular" color="text.dark">
          {row.expandedJobs}
        </Typography>
      </Box>
    ),
    subHeaderType: "custom",
    isSortable: true,
    customSubHeaderComponent: (summary) => (
      <Box>
        <Typography variant="body1Medium" color="text.darker">
          {summary.originalJobs}
        </Typography>
        <Typography variant="body2Regular" color="text.dark">
          {summary.expandedJobs}
        </Typography>
      </Box>
    ),
  },
];

export const tableColumnsPublisher = [
  {
    field: "publisherName",
    headerName: (
      <Box sx={{ padding: "6px 0px 6px 0px" }}>
        <Typography variant="body1SemiBold" color="text.darker">
          Publisher name
        </Typography>
      </Box>
    ),
    type: "custom",
    subHeaderField: "publisherName",
    emptyCellText: "N/A",
    isSticky: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      boxShadow: "5px 0 10px -5px  #0000001A",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",

      color: "text.darker",
      boxShadow: "5px 0 10px -5px   #0000001A",
      // borderRadius: "8px 0 0 0",
    },
    subHeadSXProps: {
      boxShadow: "5px 0 10px -5px   #0000001A",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Medium" color="text.darker">
          Total
        </Typography>
      </Box>
    ),
    customComponent: (row) => (
      <Box>
        <Typography variant="body1Medium" color="text.darker">
          {row.publisherName}
        </Typography>
      </Box>
    ),
  },
  {
    field: "pqs",
    headerName: (
      <Box>
        <IrisTooltip
          title={
            <Typography variant="body2Regular" color="text.dark">
              Publisher Quality Score: Measures the quality of a publisher’s
              traffic and applicants
            </Typography>
          }
        >
          <Typography
            variant="body1SemiBold"
            color="text.darker"
            sx={{
              textDecoration: "underline",
              textUnderlineOffset: "4px",
              textDecorationColor: "#A0AEC0",
              textDecorationStyle: "dotted",
            }}
          >
            PQS
          </Typography>
        </IrisTooltip>
      </Box>
    ),
    type: "custom",
    emptyCellText: "N/A",
    subHeaderField: "pqs",
    isSortable: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      textAlign: "right",
      // borderRadius: "0 8px 0 0",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    customComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {row.pqs}/10
        </Typography>
      </Box>
    ),
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {row.pqs}/10
        </Typography>
      </Box>
    ),
  },
  {
    field: "budgetAllocated",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Spend
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.budgetAllocated}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    isSortable: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      textAlign: "right",
      whiteSpace: "nowrap",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {row.budgetAllocated ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedApplies",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Expected applies
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedApplies}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedApplies",
    isSortable: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      whiteSpace: "nowrap",
      textAlign: "right",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {row.expectedApplies ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedCPA",
    headerName: (
      <Typography variant="body1SemiBold" color="text.darker">
        Expected CPA
      </Typography>
    ),
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedCPA}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedCPA",
    isSortable: true,
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",

      textAlign: "right",
      whiteSpace: "nowrap",
    },
    subHeadSXProps: {
      textAlign: "right",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {row.expectedCPA ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  // {
  //   field: "expectedCPH",
  //   headerName: "Expected CPH",
  //   type: "custom",
  //   customComponent: (row) => (
  //     <Typography variant="body1Regular" color="text.darker">
  //       {row.expectedCPH}
  //     </Typography>
  //   ),
  //   emptyCellText: "N/A",
  //   subHeaderField: "expectedCPH",
  //   bodySXProps: {
  //     whiteSpace: "nowrap",
  //     borderColor: "coolGray.400",
  //
  //     textAlign: "right",
  //     boxShadow: "0px 4px 6px 0px #0000000D",
  //   },
  //   headSXProps: {
  //     borderBottom: "1px solid",
  //     borderColor: "coolGray.400",
  //
  //     textAlign: "right",
  //     boxShadow: "4px 0px 15px 0px #0000001A",
  //   },
  //   subHeadSXProps: {
  //     textAlign: "right",
  //     boxShadow: "0px 4px 6px 0px #0000000D",
  //   },
  //   subHeaderType: "custom",
  //   customSubHeaderComponent: (row) => (
  //     <Box sx={{ px: 1.25, py: 1.5 }}>
  //       <Typography variant="body1Regular" color="text.darker">
  //         {row.expectedCPH ?? "NA"}
  //       </Typography>
  //     </Box>
  //   ),
  // },
  // {
  //   field: "expectedHires",
  //   headerName: "Expected hires",
  //   type: "custom",
  //   customComponent: (row) => (
  //     <Typography variant="body1Regular" color="text.darker">
  //       {row.expectedHires}
  //     </Typography>
  //   ),
  //   emptyCellText: "N/A",
  //   subHeaderField: "expectedHires",
  //   bodySXProps: {
  //     whiteSpace: "nowrap",
  //     borderColor: "coolGray.400",
  //
  //     textAlign: "right",
  //     boxShadow: "0px 4px 6px 0px #0000000D",
  //   },
  //   headSXProps: {
  //     borderBottom: "1px solid",
  //     borderColor: "coolGray.400",
  //
  //     textAlign: "right",
  //     boxShadow: "4px 0px 15px 0px #0000001A",
  //   },
  //   subHeadSXProps: {
  //     textAlign: "right",
  //     boxShadow: "0px 4px 6px 0px #0000000D",
  //   },
  //   subHeaderType: "custom",
  //   customSubHeaderComponent: (row) => (
  //     <Box sx={{ px: 1.25, py: 1.5 }}>
  //       <Typography variant="body1Regular" color="text.darker">
  //         {row.expectedHires ?? "NA"}
  //       </Typography>
  //     </Box>
  //   ),
  // },
];
