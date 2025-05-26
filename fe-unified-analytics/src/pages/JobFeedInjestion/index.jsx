import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  InputAdornment,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { IrisTable, IrisTextField, IrisTheme } from "@joveo/react-iris";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import { IrisTableStyles } from "./styles";
import { tableHeaderArr } from "./data";
import { mediaPlannerClient } from "../../helpers/axiosClient";

import AddOrEditCustomer from "./AddOrEditCustomer";
import { FEED_MAPPING_FIELDS } from "./contants";

const MpEditIcon = () => <EditIcon sx={{ color: "primary.main" }} />;

const JobFeedInjestion = () => {
  const [feedSchemaMappingMetadata, setFeedSchemaMappingMetadata] = useState(
    JSON.parse(JSON.stringify(FEED_MAPPING_FIELDS))
  );
  const [isAddEditMode, setIsAddEditMode] = useState(false);
  const [clientList, setClientList] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormDetailsLoading, setIsFormDetailsLoading] = useState(false);
  const [formState, setFormState] = useState({
    customerName: "",
    jobUrl: "",
    jobCategory: [],
    brandName: "",
    country: [{ display: "United States", value: "United States" }],
    atsName: "",
    schemaMappings: {},
    applicationFormComplexity: {
      loginRequired: false,
      numberOfPagesInApplicationForm: 0,
      numberOfDocumentsToUpload: 0,
    },
    defaultCtaPercentage: "",
  });
  const [snackBarstate, setSnackBarState] = useState({
    open: false,
    message: "",
    type: "",
  });
  const [selectedClient, setSelectedClient] = useState(null);

  const defaultColummns = [
    ...tableHeaderArr,
    {
      field: "action",
      headerName: "Action",
      type: "custom",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
        // boxShadow: "0px -1px 0px 0px #CBD5E0 inset",
      },
      subHeadSXProps: {
        height: "10px",
        borderColor: "coolGray.400",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
        borderRadius: "0 8px 0 0",
        // boxShadow: "0px -1px 0px 0px #CBD5E0 inset",
      },
      customComponent: (row) =>
        row.action === "edit" && (
          <Box
            sx={{
              display: "flex",
              p: 1,
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => handleEdit(row?.id)}
          >
            {isFormDetailsLoading && selectedClient === row?.id ? (
              <CircularProgress color="inherit" size={16} />
            ) : (
              <MpEditIcon />
            )}
          </Box>
        ),
    },
  ];
  const getClientList = async () => {
    setIsLoading(true);
    try {
      const response = await mediaPlannerClient.get("/clients");
      if (response.status === 200 && response?.data) {
        setClientList(response.data?.data);
        setIsLoading(false);
      }
    } catch (error) {
      setSnackBarState({
        open: true,
        message: "Error fetching customer list",
        type: "error",
      });
    }
  };
  const generateTableRows = () => {
    const startIndex = currentPage * pageSize;
    const paginatedData = clientList.slice(startIndex, startIndex + pageSize);

    return paginatedData.map((client) => ({
      ...client,
      action: "edit",
    }));
  };
  const handleEdit = (clientId) => {
    setIsAddEditMode(true);
    setSelectedClient(clientId);
    getClientDetails(clientId);
  };
  const getClientDetails = async (clientId) => {
    setIsFormDetailsLoading(true);
    try {
      const response = await mediaPlannerClient.get(
        `/client?clientId=${clientId}`
      );
      if (response.status === 200 && response?.data) {
        setFormState((prevState) => ({
          ...prevState,
          customerName: response.data?.customerName,
          brandName: response.data?.brandName,
          jobUrl: response.data?.feed.xmlFeedUrl,
          jobCategory: response.data?.jobCategories?.map((category) => ({
            display: category,
            value: category,
          })),
          country:
            response.data?.country === "United States"
              ? [
                  {
                    display: response.data?.country,
                    value: response.data?.country,
                  },
                ]
              : [{ display: "United States", value: "United States" }],
          atsName: response.data?.ats,
          schemaMappings: response.data?.feed?.schemaMappings,
          applicationFormComplexity: response.data?.applicationFormComplexity,
          defaultCtaPercentage: response.data?.defaultCtaPercentage,
        }));
        setIsFormDetailsLoading(false);
      }
    } catch (error) {
      setSnackBarState({
        open: true,
        message: "Error fetching customer details",
        type: "error",
      });
      setIsAddEditMode(false);
      setSelectedClient(null);
    }
  };

  useEffect(() => {
    if (isAddEditMode) return;
    getClientList();
  }, [isAddEditMode]);

  return (
    <ThemeProvider theme={IrisTheme}>
      <CssBaseline></CssBaseline>
      <Box
        sx={{
          height: "100vh",
          width: "calc(100vw - 5rem)",
          overflowY: "auto",
          ...IrisTableStyles,
        }}
        className="jobFeedInjestionParentContainer"
      >
        {snackBarstate.open && (
          <Snackbar
            open={snackBarstate.open}
            autoHideDuration={6000}
            onClose={() => setSnackBarState({ open: false })}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            sx={{
              width: "500px",
              transform: `translateX(calc((100vw - 500px)/2 ))`,
            }}
            key={"bottom" + "center"}
          >
            <Alert
              severity={snackBarstate.type}
              variant="filled"
              sx={{ width: "100%" }}
              onClose={() => setSnackBarState({ open: false })}
            >
              {snackBarstate.message}
            </Alert>
          </Snackbar>
        )}
        {isAddEditMode && !isFormDetailsLoading ? (
          <AddOrEditCustomer
            formState={formState}
            setFormState={setFormState}
            isFormDetailsLoading={isFormDetailsLoading}
            selectedClient={selectedClient}
            setIsAddEditMode={setIsAddEditMode}
            setSelectedClient={setSelectedClient}
            setSnackBarState={setSnackBarState}
            feedSchemaMappingMetadata={feedSchemaMappingMetadata}
            setFeedSchemaMappingMetadata={setFeedSchemaMappingMetadata}
          />
        ) : (
          <Box
            className="customerTableContainer"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              px: 30,
              py: 22,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "end",
              }}
            >
              <Typography variant="subtitle2SemiBold" color="plainGray.700">
                Existing customer list
              </Typography>
              <Button
                sx={{
                  backgroundColor: "primary.main",
                  "&:hover": {
                    backgroundColor: "primary.main",
                    color: "white",
                  },
                }}
                onClick={() => setIsAddEditMode(true)}
              >
                <Typography variant="body1Medium" color="white">
                  Add new customer
                </Typography>
              </Button>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {/* <IrisTextField
                className="search-box"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                placeholder="Search brand name and press Enter"
                value={""}
                //   onChange={(e) => setSearchString(e.target.value)}
                //   onKeyDown={(e) => handleUserSearchInput(e)}
                sx={{
                  // width: "805px",
                  "& .MuiInputBase-root": {
                    paddingLeft: "12px",
                    backgroundColor: "white",
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "coolGray.200",
                    borderRadius: "4px 4px 0 0",
                  },
                  "& .MuiInputBase-input": {
                    paddingLeft: "0px",
                  },
                }}
                mergeHelperTextElement={false}
              /> */}
              <IrisTable
                className="customerListtable"
                multiSelect={false}
                columns={defaultColummns}
                rows={generateTableRows()}
                isTableLoading={isLoading}
                totalRecords={clientList.length}
                isPagination={true}
                pageIndex={currentPage}
                pageSize={pageSize}
                pageSizeOptions={[5, 10, 25]}
                onPageChange={(newPage) => {
                  setCurrentPage(newPage);
                }}
                onPageSizeChange={(newPageSize) => {
                  setPageSize(newPageSize);
                  setCurrentPage(0); // Reset to first page when changing page size
                }}
                noResultComponent={
                  <Typography variant="subtitle2Medium" color="coolGray.700">
                    No customers found
                  </Typography>
                }
                tableStyle={{
                  tableBox: {
                    border: "1px solid",
                    borderColor: "coolGray.200",
                  },
                  Typography: {},
                  tablePagination: {
                    backgroundColor: "#FFFFFF",
                    borderRadius: "0 0 12px 12px",
                    borderTop: "1px solid",
                    borderColor: "coolGray.200",
                  },
                }}
              />
            </Box>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
};

export default JobFeedInjestion;
