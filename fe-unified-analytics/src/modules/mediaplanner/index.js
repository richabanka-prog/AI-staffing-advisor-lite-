import React, { useEffect, useState } from "react";
import {
  useSearchParams,
  Route,
  Routes,
  Outlet,
  useLocation,
  useNavigate,
  Navigate,
  useParams,
} from "react-router-dom";
import { mediaPlannerClient } from "../../helpers/axiosClient";
import MarketInsightsSMP from "./pages/MarketInsights";
import {
  Box,
  CircularProgress,
  CssBaseline,
  ThemeProvider,
} from "@mui/material";
import { IrisTheme } from "@joveo/react-iris";
import { useGlobalDataStore } from "../../stores/global";
import { useShallow } from "zustand/react/shallow";
import MediaPlanSMP from "./pages/MediaPlan";

const MediaPlanner = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  const { setSelectedSMPCustomerId, selectedSMPCustomerId } =
    useGlobalDataStore(
      useShallow((state) => ({
        setSelectedSMPCustomerId: state.setSelectedSMPCustomerId,
        selectedSMPCustomerId: state.selectedSMPCustomerId,
      }))
    );

  // Fetch first customer if we're at the base route
  useEffect(() => {
    const fetchFirstCustomer = async () => {
      if (location.pathname === "/media-planner") {
        try {
          const response = await mediaPlannerClient.get("/clients");
          if (response.status === 200 && response?.data?.data?.length > 0) {
            const firstCustomerId = response.data.data[0].id;
            navigate({
              pathname: "/media-planner/market-mp-insights",
              search: `?customerId=${firstCustomerId}`,
            });
          }
        } catch (error) {
          console.error("Error fetching clients:", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    };

    fetchFirstCustomer();
  }, [location.pathname, navigate]);

  useEffect(() => {
    const customerId = searchParams.get("customerId");
    if (!customerId) return;

    // Update selected customer ID if it's different
    if (customerId !== selectedSMPCustomerId) {
      setSelectedSMPCustomerId(customerId);
    }
  }, [searchParams, selectedSMPCustomerId]);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress size={40} sx={{ color: "primary.main" }} />
      </Box>
    );
  }

  return (
    <ThemeProvider theme={IrisTheme}>
      <CssBaseline />
      <Routes>
        <Route path={"/market-mp-insights"} element={<MarketInsightsSMP />} />
        <Route path={"/media-plan"} element={<MediaPlanSMP />} />
      </Routes>
    </ThemeProvider>
  );
};

export default MediaPlanner;
