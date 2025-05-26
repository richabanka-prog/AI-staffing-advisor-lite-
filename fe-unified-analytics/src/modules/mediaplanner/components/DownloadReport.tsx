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
  const { selectedSMPCustomerID, setSnackBarState } = props;
  // const { selectedSMPCustomerName } = useGlobalDataStore(
  //   useShallow((state) => ({
  //     selectedSMPCustomerName: state.selectedSMPCustomerName,
  //   }))
  // );
  const [searchParams, setSearchParams] = useSearchParams();
  const customerName = searchParams.get("customerName");
  const [isOpen, setIsOpen] = React.useState(false);
  const [reportName, setReportName] = React.useState(
    `Media Plan - ${customerName}`
  );
  const [reportLevel, setReportLevel] = React.useState([
    { display: "ALL", value: "ALL" },
  ]);
  const [isReportDownloading, setIsReportDownloading] = React.useState(false);
  const onClose = () => {
    setIsOpen(false);
  };

  const handleDownloadReport = async () => {
    setIsReportDownloading(true);
    setSnackBarState({
      open: true,
      message: "Downloading report",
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
          link.setAttribute("download", "file"); // You can set a default file name here
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setSnackBarState({
            open: true,
            message: "Downloaded report",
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
              error={!reportName}
              helperText={
                !reportName && (
                  <Box display={"flex"} alignItems={"center"} gap={0.25}>
                    <ErrorIcon
                      sx={{ height: "16px", width: "16px" }}
                      color="error"
                    />
                    <span>Required</span>
                  </Box>
                )
              }
              onChange={(e) => setReportName(e.target.value)}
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
                { display: "Campaign & Publisher", value: "ALL" },
                { display: "Campaign", value: "CAMPAIGN" },
                { display: "Publisher", value: "PUBLISHER" },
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
              disabled={!reportName || !reportLevel}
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
