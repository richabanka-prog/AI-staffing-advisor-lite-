import { IrisTooltip } from "@joveo/react-iris";
import { Box, Typography } from "@mui/material";

export const tableColumnsCampaign = [
  {
    field: "campaignName",
    headerName: (
      <Typography variant="body1Medium" color="text.darker">
        Campaign name
      </Typography>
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
      padding: "16px",
      color: "text.darker",
      boxShadow: "5px 0 10px -5px   #0000001A",
      // borderRadius: "8px 0 0 0",
    },
    subHeadSXProps: {
      boxShadow: "5px 0 10px -5px   #0000001A",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Medium" color="text.darker">
          Total
        </Typography>
      </Box>
    ),
    customComponent: (row) => (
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
    ),
  },
  {
    field: "budgetAllocated",
    headerName: (
      <Typography variant="body1Medium" color="text.darker">
        Budget allocated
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
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      color: "text.darker",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {summary.budgetAllocated ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedCPA",
    headerName: (
      <Typography variant="body1Medium" color="text.darker">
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
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {summary.expectedCPA ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedApplies",
    headerName: (
      <Typography variant="body1Medium" color="text.darker">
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
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      color: "text.darker",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {summary.expectedApplies ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "totalJobs",
    headerName: (
      <Typography variant="body1Medium" color="text.darker">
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
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      color: "text.darker",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (summary) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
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
        <IrisTooltip title="This is the original number of jobs for the campaign.">
          <Typography
            variant="body1Medium"
            color="text.darker"
            sx={{
              textDecoration: "underline",
              textUnderlineOffset: "4px",
              textDecorationColor: "#A0AEC0",
              textDecorationStyle: "dotted",
            }}
          >
            Original Jobs
          </Typography>
        </IrisTooltip>
        <Typography
          variant="body2Regular"
          color="text.dark"
          sx={{
            textDecoration: "underline",
            textUnderlineOffset: "4px",
            textDecorationColor: "#A0AEC0",
            textDecorationStyle: "dotted",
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
      padding: "16px",
      textAlign: "right",
      padding: "9px 12px 9px 12px !important",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
      // borderRadius: "0 8px 0 0",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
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
      <Box sx={{ padding: "16px 8px 16px 8px" }}>
        <Typography variant="body1SemiBold" color="text.darker">
          Publisher name
        </Typography>
      </Box>
    ),
    type: "custom",
    subHeaderField: "publisherName",
    emptyCellText: "N/A",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "24px 20px 24px 20px",
      color: "text.darker",
      boxShadow: "4px 0px 15px 0px #0000001A",
      // borderRadius: "8px 0 0 0",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box sx={{ padding: "16px 8px 16px 8px" }}>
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
        <IrisTooltip title="Publisher Quality Score(PQS) is a score that measures the quality of the publisher's traffic.">
          <Typography
            variant="body1Medium"
            color="text.dark"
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
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
      // borderRadius: "0 8px 0 0",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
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
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {row.pqs}/10
        </Typography>
      </Box>
    ),
  },
  {
    field: "budgetAllocated",
    headerName: "Budget allocated",
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.budgetAllocated}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "budgetAllocated",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {row.budgetAllocated ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedCPA",
    headerName: "Expected CPA",
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedCPA}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedCPA",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {row.expectedCPA ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedApplies",
    headerName: "Expected applies",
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
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {row.expectedApplies ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedCPH",
    headerName: "Expected CPH",
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedCPH}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedCPH",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {row.expectedCPH ?? "NA"}
        </Typography>
      </Box>
    ),
  },
  {
    field: "expectedHires",
    headerName: "Expected hires",
    type: "custom",
    customComponent: (row) => (
      <Typography variant="body1Regular" color="text.darker">
        {row.expectedHires}
      </Typography>
    ),
    emptyCellText: "N/A",
    subHeaderField: "expectedHires",
    bodySXProps: {
      whiteSpace: "nowrap",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    headSXProps: {
      borderBottom: "1px solid",
      borderColor: "coolGray.400",
      padding: "16px",
      textAlign: "right",
      boxShadow: "4px 0px 15px 0px #0000001A",
    },
    subHeadSXProps: {
      textAlign: "right",
      boxShadow: "0px 4px 6px 0px #0000000D",
    },
    subHeaderType: "custom",
    customSubHeaderComponent: (row) => (
      <Box sx={{ px: 1.25, py: 1.5 }}>
        <Typography variant="body1Regular" color="text.darker">
          {row.expectedHires ?? "NA"}
        </Typography>
      </Box>
    ),
  },
];
