import { IrisButton, IrisSelect, IrisTextField } from "@joveo/react-iris";
import { DownloadOutlined } from "@mui/icons-material";
import { Box, CircularProgress, Dialog, Typography } from "@mui/material";
import * as React from "react";
import ErrorIcon from "@mui/icons-material/Error";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { mediaPlannerClient } from "../../../helpers/axiosClient";
import { useSearchParams } from "react-router-dom";

export function DownloadReport(props) {
  const { selectedSMPCustomerID, setSnackBarState, customerName } = props;
  // const { selectedSMPCustomerName } = useGlobalDataStore(
  //   useShallow((state) => ({
  //     selectedSMPCustomerName: state.selectedSMPCustomerName,
  //   }))
  // );
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = React.useState(false);
  const [reportName, setReportName] = React.useState(
    `Media Plan - ${customerName}`
  );
  const [reportLevel, setReportLevel] = React.useState([
    { display: "Publisher & Campaign", value: "ALL" },
  ]);
  const [isReportDownloading, setIsReportDownloading] = React.useState(false);
  const [hasInvalidChar, setHasInvalidChar] = React.useState(false);
  const [exceedsCharLimit, setExceedsCharLimit] = React.useState(false);
  const onClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setReportName(`Media Plan - ${customerName}`);
    }, 100);
  };

  const handleDownloadReport = async () => {
    setIsReportDownloading(true);
    setSnackBarState({
      open: true,
      message: "Your report is downloading",
      type: "info",
    });
    const postData = {
      reportName,
      reportLevel: reportLevel[0].value,
    };
    onClose();
    try {
      const response = await mediaPlannerClient.post(
        `/fetch-report/${selectedSMPCustomerID}/download`,
        postData
      );
      if (response.status === 200) {
        const apiResponse = response.data.data;
        // Download the file using the unsignedUrl
        if (apiResponse.unsignedUrl) {
          const link = document.createElement("a");
          link.href = apiResponse.unsignedUrl;
          link.setAttribute("download", apiResponse.fileName || "report"); // Use fileName from API response
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setSnackBarState({
            open: true,
            message: "Your report is downloaded",
            type: "success",
          });
        }
      }
    } catch (error) {
      console.error("Error downloading the report:", error);
    } finally {
      setIsReportDownloading(false);
    }
  };
  React.useEffect(() => {
    setReportName(`Media Plan - ${customerName}`);
  }, [customerName]);

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          border: "1px solid",
          borderColor: "border.light",
          px: 2,
          py: 1,
          borderRadius: 1,
          cursor: "pointer",
        }}
        onClick={() => setIsOpen(true)}
      >
        <DownloadOutlined
          sx={{ height: "16px", width: "16px", color: "icon.darker" }}
        />
        <Typography variant="body1Medium" color="text.dark">
          Download Report
        </Typography>
      </Box>
      <Dialog
        open={isOpen}
        onClose={() => onClose()}
        sx={{
          "& .MuiPaper-root": {
            borderRadius: "8px",
            "&.MuiDialog-paper": {
              boxShadow: "none",
            },
          },
        }}
      >
        <Box
          sx={{
            px: 5,
            pt: 5,
            overflowY: "auto",
          }}
        >
          <Typography
            variant="h6"
            mb={"4px !important"}
            color={"plainGray.900"}
            children={`Download report`}
          />

          <Box mt={5} width={"420px"}>
            <Typography
              variant="body1Regular"
              color={"plainGray.700"}
              component={"div"}
              mb={"4px !important"}
              children={
                <>
                  <span style={{ color: "red" }}>* </span>
                  <span>Report name</span>
                </>
              }
            />
            <IrisTextField
              name="reportName"
              value={reportName}
              placeholder="Enter here"
              error={!reportName || hasInvalidChar || exceedsCharLimit}
              helperText={
                (!reportName || hasInvalidChar || exceedsCharLimit) && (
                  <Box display={"flex"} alignItems={"center"} gap={0.25}>
                    <ErrorIcon
                      sx={{ height: "16px", width: "16px" }}
                      color="error"
                    />
                    <span style={{ color: "#d32f2f" }}>
                      {!reportName
                        ? "Required"
                        : exceedsCharLimit
                        ? "Max. character limit is 70"
                        : "Only following special characters allowed . , - _ ()"}
                    </span>
                  </Box>
                )
              }
              onChange={(e) => {
                const value = e.target.value;

                // Check character limit first
                if (value.length > 70) {
                  setExceedsCharLimit(true);
                  return; // Don't update the field value
                }

                // Allow letters, numbers, spaces, and specific special characters: . , - _ ( )
                // Trim to check if it starts with space
                const trimmedValue = value.trimStart();
                const regex = /^[a-zA-Z0-9.,\-_() ]*$/;

                if (
                  value === "" ||
                  (regex.test(value) && value === trimmedValue)
                ) {
                  setReportName(value);
                  setHasInvalidChar(false);
                  setExceedsCharLimit(false);
                } else {
                  setHasInvalidChar(true);
                  setExceedsCharLimit(false);
                }
              }}
              mergeHelperTextElement={false}
            />
          </Box>
          <Box mt={3} mb={5} width={"420px"}>
            <Typography
              variant="body1Regular"
              color={"plainGray.700"}
              component={"div"}
              mb={"4px !important"}
              children={
                <>
                  <span style={{ color: "red" }}>* </span>
                  <span>Select level</span>
                </>
              }
            />
            <IrisSelect
              options={[
                { display: "Publisher & Campaign ", value: "ALL" },
                { display: "Publisher", value: "PUBLISHER" },
                { display: "Campaign", value: "CAMPAIGN" },
              ]}
              selectedValues={reportLevel}
              onSelect={(opt: any) => setReportLevel(opt)}
              width={"420px"}
              placeholder="Select strategy"
              // @ts-ignore
              sx={{ marginTop: "0px" }}
              mergeHelperTextElement={false}
            />
          </Box>
        </Box>
        {/* <----Footer----> */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            py: 1.5,
            pr: 4,
            borderTop: "1px solid",
            borderColor: "coolGray.400",
            boxShadow:
              "0px -4px 6px 0px rgba(0, 0, 0, 0.10), 0px -2px 4px 0px rgba(0, 0, 0, 0.06)",
          }}
        >
          <Box display={"flex"} gap={1.25}>
            <IrisButton
              variant="outlined"
              onClick={() => onClose()}
              children={
                <Typography
                  variant="body1Medium"
                  color={"plainGray.700"}
                  children={"Cancel"}
                />
              }
            />

            <IrisButton
              variant="contained"
              disabled={!reportName || !reportLevel || exceedsCharLimit}
              onClick={handleDownloadReport}
            >
              {!isReportDownloading ? (
                <Typography
                  variant="body1Medium"
                  color={"common.white"}
                  children={"Download"}
                />
              ) : (
                <CircularProgress size={14} sx={{ color: "white" }} />
              )}
            </IrisButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
}
