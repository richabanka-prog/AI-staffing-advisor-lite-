import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { IrisTable, IrisTextField, IrisTheme } from "@joveo/react-iris";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import { IrisTableStyles } from "./styles";
import { tableHeaderArr } from "./data";
import { mediaPlannerClient } from "../../helpers/axiosClient";

import AddOrEditCustomer from "./AddOrEditCustomer";

const MpEditIcon = () => <EditIcon sx={{ color: "icon.dark" }} />;

const JobFeedInjestion = () => {
  const [isAddEditMode, setIsAddEditMode] = useState(false);
  const [clientList, setClientList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormDetailsLoading, setIsFormDetailsLoading] = useState(false);
  const [formState, setFormState] = useState({
    customerName: "",
    jobUrl: "",
    jobCategory: [],
    country: "",
    atsName: "",
    schemaMappings: {},
    applicationFormComplexity: {
      loginRequired: false,
      numberOfPagesInApplicationForm: 0,
      numberOfDocumentsToUpload: 0,
    },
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
      console.log(error);
    }
  };
  const generateTableRows = () => {
    return clientList?.map((client) => {
      return {
        ...client,
        action: "edit",
      };
    });
  };
  const handleEdit = (clientId) => {
    console.log(clientId, "editCall");
    setIsAddEditMode(true);
    setSelectedClient(clientId);
    getClientDetails(clientId);
  };
  const getClientDetails = async (clientId) => {
    setIsFormDetailsLoading(true);
    try {
      const response = await mediaPlannerClient.get(
        `/client/${clientId}?clientId=${clientId}`
      );
      if (response.status === 200 && response?.data) {
        setFormState((prevState) => ({
          ...prevState,
          customerName: response.data?.customerName,
          jobUrl: response.data?.feed.xmlFeedUrl,
          jobCategory: response.data?.jobCategories?.map((category) => ({
            display: category,
            value: category,
          })),
          country: [
            { label: response.data?.country, value: response.data?.country },
          ],
          atsName: response.data?.ats,
          schemaMappings: response.data?.feed?.schemaMappings,
          applicationFormComplexity: response.data?.applicationFormComplexity,
        }));
        setIsFormDetailsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getClientList();
  }, []);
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
      >
        {isAddEditMode && !isFormDetailsLoading ? (
          <AddOrEditCustomer
            formState={formState}
            setFormState={setFormState}
            isFormDetailsLoading={isFormDetailsLoading}
            selectedClient={selectedClient}
            setIsAddEditMode={setIsAddEditMode}
            setSelectedClient={setSelectedClient}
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
                Exisiting customer list
              </Typography>
              <Button
                sx={{
                  backgroundColor: "#2196F3",
                }}
                onClick={() => setIsAddEditMode(true)}
              >
                <Typography variant="body1Medium" color="white">
                  Add new customer
                </Typography>
              </Button>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <IrisTextField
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
              />
              <IrisTable
                className="customerListtable"
                multiSelect={false}
                // hideSelectAll={true}
                // applyTableCellBorder={true}
                columns={defaultColummns}
                rows={generateTableRows()}
                isTableLoading={isLoading}
                // subHeaderData={subHeaderData}
                totalRecords={5}
                isPagination={true}
                pageIndex={0}
                //   sortField={sortBy}
                //   sortOrder={sortOrder}
                //   onSort={(hey) => {
                //     const field = hey.sortField;
                //     const order = hey.sortOrder;
                //     setSortOrder(field);
                //     setSortBy(order);
                //   }}
                pageSize={5}
                //   selectedRows={selectedCandidate}
                //   onSelectionChange={(data) => {
                //     setSelectedCandidate([...data]);
                //   }}
                pageSizeOptions={[5, 10, 25]}
                onPageChange={(newPage) => {
                  console.log(newPage);
                }}
                onPageSizeChange={(pageSize) => {
                  console.log(pageSize);
                }}
                noResultComponent={
                  <Typography variant="subtitle2Medium" color="coolGray.700">
                    Hello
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
