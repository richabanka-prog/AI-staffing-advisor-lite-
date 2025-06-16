import React, { useEffect, useState } from "react";
import { IrisSelect, IrisTheme } from "@joveo/react-iris";
import {
  Box,
  CircularProgress,
  CssBaseline,
  Skeleton,
  ThemeProvider,
} from "@mui/material";
import { mediaPlannerClient } from "../../../helpers/axiosClient";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";

const CustomerSelect = () => {
  const [clientListOptions, setClientListOptions] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Add this line
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const {
    isSMPDataLoading,
    setIsSMPDataLoading,
    selectedSMPCustomerId,
    setSelectedSMPCustomerId,
  } = useGlobalDataStore(
    useShallow((state) => ({
      isSMPDataLoading: state.isSMPDataLoading,
      setIsSMPDataLoading: state.setIsSMPDataLoading,
      selectedSMPCustomerId: state.selectedSMPCustomerId,
      setSelectedSMPCustomerId: state.setSelectedSMPCustomerId,
    }))
  );

  // Get customerId from query params
  const getCurrentCustomerId = () => {
    return searchParams.get("customerId");
  };

  useEffect(() => {
    getClientList();
  }, []);

  // Monitor URL changes and update selected client accordingly
  useEffect(() => {
    const currentCustomerId = getCurrentCustomerId();

    // Only proceed if we have client options and a customerId
    if (clientListOptions.length > 0 && currentCustomerId) {
      // Check if the customerId exists in the client list
      const validClient = clientListOptions.find(
        (client) => client.value === currentCustomerId
      );

      if (validClient) {
        // Valid customerId - update selected client if it's different
        const currentSelectedId = selectedClient?.[0]?.value;
        if (currentSelectedId !== currentCustomerId) {
          setSelectedClient([validClient]);
          setSelectedSMPCustomerId(currentCustomerId);
        }
      } else {
        // Invalid customerId - redirect to error page
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("errorAPP", "SALES_MEDIA_PLANNER");
        navigate({
          pathname: "/error",
          search: newSearchParams.toString(),
        });
      }
    } else if (clientListOptions.length > 0 && !currentCustomerId) {
      // No customerId in URL but we have clients - redirect to first client
      const firstClient = clientListOptions[0];
      setSelectedClient([firstClient]);
      setSelectedSMPCustomerId(firstClient.value);

      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("customerId", firstClient.value);

      if (location.pathname === "/media-planner") {
        navigate({
          pathname: "/media-planner/market-mp-insights",
          search: newSearchParams.toString(),
        });
      } else {
        setSearchParams(newSearchParams);
      }
    }
  }, [searchParams, clientListOptions]); // Watch for changes in URL params and client list

  const getClientList = async () => {
    setIsSMPDataLoading(true);
    setIsLoading(true);
    try {
      const response = await mediaPlannerClient.get("/clients");
      if (response.status === 200 && response?.data?.data?.length > 0) {
        const clientListOptions = response.data.data.map((client) => ({
          value: client.id,
          display: client.name,
        }));
        setClientListOptions(clientListOptions);
      } else {
        // No clients found - redirect to error page
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("errorAPP", "SALES_MEDIA_PLANNER");
        navigate({
          pathname: "/error",
          search: newSearchParams.toString(),
        });
      }
    } catch (error) {
      // API error - redirect to error page
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.set("errorAPP", "SALES_MEDIA_PLANNER");
      navigate({
        pathname: "/error",
        search: newSearchParams.toString(),
      });
    } finally {
      setIsSMPDataLoading(false);
      setIsLoading(false);
    }
  };

  const handleClientSelect = (options) => {
    if (!options || options.length === 0) return;
    setIsSMPDataLoading(true);
    const selectedOption = options[0];
    setSelectedClient(options);
    setSelectedSMPCustomerId(selectedOption.value);

    // Update query params while preserving existing ones
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("customerId", selectedOption.value);
    newSearchParams.delete("campaignId");
    setSearchParams(newSearchParams);
    setIsSMPDataLoading(false);
  };

  return (
    <ThemeProvider theme={IrisTheme}>
      <CssBaseline />
      <Box
        sx={{
          "& > .MuiFormControl-root:first-of-type": {
            height: "56px",
            background: "#202E49 !important",
            overflow: "hidden",
            width: "180px",
          },
          "& .MuiTypography-root": {
            color: "#FFFFFF80",
            pt: 1,
            mb: "0px !important",
            ml: 2.5,
          },
        }}
      >
        {isSMPDataLoading || isLoading ? (
          <Skeleton variant="text" width={180} height={48} />
        ) : (
          <IrisSelect
            fieldLabel={"Client"}
            options={clientListOptions.length > 0 ? clientListOptions : []}
            width="256px"
            onSelect={handleClientSelect}
            selectedValues={selectedClient}
            showSearch={true}
            MenuProps={{
              PaperProps: {
                sx: {
                  "&.MuiPaper-root": {
                    mt: 1.5,
                    ml: 4.75,
                  },
                },
              },
            }}
            sx={{
              "& .MuiInputBase-root": {
                border: 0,
                pl: 2.5,
                "& .MuiSelect-icon": {
                  mr: 1,
                },
              },
              "& .MuiSelect-select": {
                border: 0,
                boxShadow: "none",
                padding: 0,
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: 0,
              },
              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                {
                  border: "none",
                },
              "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
                {
                  border: "none",
                },
              "& .MuiInputBase-input": {
                color: "#FFFFFF",
              },
              "& .MuiSelect-icon": {
                color: "#FFFFFF",
              },
            }}
            searchPlaceHolder="Search Customer Name"
          />
        )}
      </Box>
    </ThemeProvider>
  );
};

export default CustomerSelect;
