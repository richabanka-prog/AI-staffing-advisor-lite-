import { Box, Typography } from "@mui/material";

export const tableColumnsCampaign = [
  {
    field: "campaignName",
    headerName: "Campaign name",
    type: "string",
    subHeaderField: "campaignName",
    emptyCellText: "N/A",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      borderRadius: "8px 0 0 0",
    },
  },
  {
    field: "budgetAllocated",
    headerName: "Budget allocated",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "expectedCPA",
    headerName: "Expected CPA",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "expectedApplies",
    headerName: "Expected applies",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "totalJobs",
    headerName: "Total jobs",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "totalJobs",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "originalJobs",
    headerName: (
      <Box>
        <Typography variant="body1Medium" color="text.dark">
          Original Jobs
        </Typography>
        <Typography variant="body2Regular" color="text.light">
          Expanded Jobs
        </Typography>
      </Box>
    ),
    type: "custom",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      borderRadius: "0 8px 0 0",
    },
    customComponent: (row) => (
      <Box>
        <Typography variant="body1Medium" color="text.dark">
          {row.originalJobs}
        </Typography>
        <Typography variant="body2Regular" color="text.light">
          {row.expandedJobs}
        </Typography>
      </Box>
    ),
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Medium" color="text.dark">
          {row.originalJobs}
        </Typography>
        <Typography variant="body2Regular" color="text.light">
          {row.expandedJobs}
        </Typography>
      </Box>
    ),
  },
];

export const tableColumnsPublisher = [
  {
    field: "publisherName",
    headerName: (
      <Box sx={{ padding: "16px 8px 16px 8px" }}>
        <Typography variant="body1SemiBold" color="text.darker">
          Publisher name
        </Typography>
      </Box>
    ),
    type: "string",
    subHeaderField: "publisherName",
    emptyCellText: "N/A",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "24px 20px 24px 20px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "24px 20px 24px 20px",
      borderRadius: "8px 0 0 0",
    },
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          Total
        </Typography>
      </Box>
    ),
  },
  {
    field: "pqs",
    headerName: (
      <Box>
        <Typography
          variant="body1Medium"
          color="text.dark"
          sx={{
            textDecoration: "underline",
            textUnderlineOffset: "4px",
            textDecorationColor: "#A0AEC0",
            textDecorationStyle:"dotted"
          }}
        >
          PQS
        </Typography>
      </Box>
    ),
    type: "custom",
    emptyCellText: "N/A",
    subHeaderField: "pqs",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      borderRadius: "0 8px 0 0",
    },
    customComponent: (row) => (
      <Box sx={{ padding: "6px 4px" }}>
        <Typography variant="body1Medium" color="text.dark">
          {row.pqs}/10
        </Typography>
      </Box>
    ),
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
    headerName: "Budget allocated",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    customSubHeaderComponent: (row) => (
      <Box>
        <Typography variant="body1Regular" color="text.darker">
          {row.budgetAllocated}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedCPA",
    headerName: "Expected CPA",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "expectedApplies",
    headerName: "Expected applies",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "expectedCPH",
    headerName: "Expected CPH",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "expectedCPH",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
  {
    field: "expectedHires",
    headerName: "Expected hires",
    type: "string",
    emptyCellText: "N/A",
    subHeaderField: "expectedHires",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
    },
  },
];
