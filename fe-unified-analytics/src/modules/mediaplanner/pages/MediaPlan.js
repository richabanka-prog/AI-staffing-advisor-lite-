import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { mediaPlannerClient } from "../../../helpers/axiosClient";
import {
  Box,
  Typography,
  Divider,
  Button,
  InputAdornment,
  CircularProgress,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  IrisSelect,
  IrisTextField,
  IrisTable,
  formatNumber,
  formatCurrency,
} from "@joveo/react-iris";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import EmptyTableResults from "../components/EmptyTableResults";
import BooleanSelect from "../components/BooleanSelect";
import PieChart from "../components/PieChart";
import ConfigureSekleton from "../components/ConfigureSekleton";
import {
  tableColumnsCampaign,
  tableColumnsPublisher,
} from "../components/TableColumnsMediaPlan";
import ConfigureMediaPlan from "../components/ConfigureMediaPlan";
import ExpectedClickIcon from "../components/LeftClickIcon";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import MediaPlanAnimation from "../components/MediaPlanAnimationTransition";
const PerfomanceGoalMap = [
  {
    display: "Budget",
    value: "BUDGET",
    isCurrency: true,
    isATHMandatory: false,
    minValue: 0,
    maxValue: 10000000,
  },
  {
    display: "Applies",
    value: "APPLIES_GOAL",
    isCurrency: false,
    isATHMandatory: true,
    minValue: 0,
    maxValue: 1000000,
  },
  {
    display: "CPA Goal",
    value: "CPA_GOAL",
    isCurrency: true,
    isATHMandatory: false,
    minValue: 0,
    maxValue: 1000,
  },
  {
    display: "Hires",
    value: "HIRES",
    isCurrency: false,
    isATHMandatory: true,
    minValue: 0,
    maxValue: 1000000,
  },
  {
    display: "CPH Goal",
    value: "CPH_GOAL",
    isCurrency: true,
    isATHMandatory: true,
    minValue: 0,
    maxValue: 10000,
  },
];
const MediaPlanSMP = () => {
  const { isSMPDataLoading } = useGlobalDataStore(
    useShallow((state) => ({
      isSMPDataLoading: state.isSMPDataLoading,
    }))
  );
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const customerId = searchParams.get("customerId");
  const [formState, setFormState] = useState({
    ctaPercentage: "",
    athPercentage: "",
    perfomanceGoalsinput: {
      primaryGoalType: null,
      primaryGoalValue: null,
      secondaryGoalType: null,
      secondaryGoalValue: null,
    },
    tradingStrategy: [{ display: "Balanced", value: "Balanced" }],
    campaignDuration: [
      {
        value: "30",
        label: "30 days",
      },
    ],
    mojoApply: false,
    easyApply: false,
    titleExpansion: false,
    locationExpansion: false,
  });
  const [formErrors, setFormErrors] = useState({});
  const [overallNumbers, setOverallNumbers] = useState(null);
  const [mediaPlanData, setMediaPlanData] = useState(null);
  const [isMediaPlanLoading, setIsMediaPlanLoading] = useState(true);
  const [tableViewMode, setTableViewMode] = useState({
    isGraphView: false,
    tableDataMode: "CAMPAIGN",
  });
  const [mediaAnimationLoading, setMediaAnimationLoading] = useState(false);
  const [currentAnimationStep, setCurrentAnimationStep] = useState(-1);

  const formatCurrencyNoDecimals = (
    value,
    currency = "USD",
    locale = "en-US"
  ) => {
    // Round the value to 0 decimal places
    const roundedValue = Math.round(value);
    return formatCurrency(roundedValue, currency, locale);
  };

  const handleInputChange = (e, field) => {
    const { value } = e.target;

    // Check if input is empty
    if (value === "") {
      // Allow empty values
      updateFormState(field, value);
      return;
    }

    // Handle percentage fields (ctaPercentage, athPercentage)
    if (field === "ctaPercentage" || field === "athPercentage") {
      const numValue = parseFloat(value);

      // Validate if it's a number and within 0-100 range
      if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
        updateFormState(field, value);
      } else {
        // Set error state for invalid percentage
        setFormErrors((prev) => ({
          ...prev,
          [field]: "invalid value",
        }));
      }
      return;
    }

    // Handle performance goal values
    if (field.includes("perfomanceGoalsinput")) {
      const numValue = parseFloat(value);

      // If it's not a number, don't update
      if (isNaN(numValue) && value !== "") {
        return;
      }

      // For performance goals, get the goal type to check min/max values
      if (field === "perfomanceGoalsinput.primaryGoalValue") {
        const goalType = formState?.perfomanceGoalsinput?.primaryGoalType;
        const goalConfig = PerfomanceGoalMap.find(
          (goal) => goal.value === goalType
        );

        // Check if value is within min/max range
        if (goalConfig) {
          const minValue = goalConfig.minValue || 0; // Default min to 0 if not specified
          const maxValue = goalConfig.maxValue;

          // Validate within range (if maxValue is defined)
          if (
            (maxValue === undefined || numValue <= maxValue) &&
            numValue >= minValue
          ) {
            updateFormState(field, value);
          } else {
            const [parent, child] = field.split(".");
            setFormErrors((prev) => ({
              ...prev,
              [parent]: {
                ...prev[parent],
                [child]: "Invalid value",
              },
            }));
          }
          return;
        }
      }

      // Similar check for secondary goal value
      if (field === "perfomanceGoalsinput.secondaryGoalValue") {
        const goalType = formState?.perfomanceGoalsinput?.secondaryGoalType;
        const goalConfig = PerfomanceGoalMap.find(
          (goal) => goal.value === goalType
        );

        if (goalConfig) {
          const minValue = goalConfig.minValue || 0;
          const maxValue = goalConfig.maxValue;

          if (
            (maxValue === undefined || numValue <= maxValue) &&
            numValue >= minValue
          ) {
            updateFormState(field, value);
          } else {
            const [parent, child] = field.split(".");
            setFormErrors((prev) => ({
              ...prev,
              [parent]: {
                ...prev[parent],
                [child]: "Invalid value",
              },
            }));
          }
          return;
        }
      }
    }

    // For all other fields or if validation passed
    updateFormState(field, value);

    // Clear error if it exists
    if (formErrors?.[field]) {
      setFormErrors((prev) => ({
        ...prev,
        [field]: null,
      }));
    }
  };

  // Helper function to update form state (handles nested and simple fields)
  const updateFormState = (field, value) => {
    if (field.includes(".")) {
      // Handle nested fields (like perfomanceGoalsinput.primaryGoalValue)
      const [parent, child] = field.split(".");
      setFormState((prevState) => ({
        ...prevState,
        [parent]: {
          ...prevState[parent],
          [child]: value,
        },
      }));
    } else {
      // Handle top-level fields
      setFormState((prevState) => ({
        ...prevState,
        [field]: value,
      }));
    }
  };

  const [tableState, setTableState] = useState({
    pageIndex: 0,
    totalRecords: 0,
    pageSize: 5,
  });

  // Force re-render when table view mode changes
  const [tableKey, setTableKey] = useState(0);

  // Update the effect to also reset the table key when view mode changes
  useEffect(() => {
    setTableState((prev) => ({
      ...prev,
      pageIndex: 0,
    }));

    // Force table to re-render by changing its key
    setTableKey((prevKey) => prevKey + 1);

    console.log("Table view mode changed to:", tableViewMode.tableDataMode);
  }, [tableViewMode.tableDataMode]);

  // Modify the table columns based on the current view mode
  const getTableColumns = () => {
    if (tableViewMode.tableDataMode === "PUBLISHER") {
      return tableColumnsPublisher;
    } else {
      return tableColumnsCampaign;
    }
  };

  const generateTableRows = (type = "row") => {
    let tableRowsData = [];

    console.log("Generating table rows for mode:", tableViewMode.tableDataMode);

    if (
      !tableViewMode.isGraphView &&
      tableViewMode.tableDataMode === "CAMPAIGN"
    ) {
      tableRowsData = mediaPlanData?.campaignData?.campaignWiseData || [];
      const summaryData = mediaPlanData?.campaignData?.campaignDataSummary;
      if (type === "row") {
        let rows = [];
        tableRowsData.forEach((row) => {
          rows.push({
            id: row.campaignId || `row-${Math.random()}`,
            campaignName: row.campaignName,
            budgetAllocated: formatCurrencyNoDecimals(
              row.budgetAllocated,
              "USD",
              "en-US"
            ),
            expectedCPA: formatCurrencyNoDecimals(
              row.expectedCPA,
              "USD",
              "en-US"
            ),
            expectedApplies: formatNumber(row.expectedApplies),
            totalJobs: formatNumber(row.totalJobs),
            expandedJobs: formatNumber(row.jobs?.expandedJobs),
            originalJobs: formatNumber(row.jobs?.originalJobs),
          });
        });

        // Implement client-side pagination
        const startIndex = tableState.pageIndex * tableState.pageSize;
        const endIndex = startIndex + tableState.pageSize;

        // Update total records count
        if (tableState.totalRecords !== rows.length) {
          setTableState((prev) => ({
            ...prev,
            totalRecords: rows.length,
          }));
        }

        // Return paginated data
        return rows.slice(startIndex, endIndex);
      } else if (type === "subheaderData") {
        if (!summaryData) return null;

        return {
          campaignName: "Total",
          budgetAllocated: formatCurrencyNoDecimals(
            summaryData.budgetAllocated,
            "USD",
            "en-US"
          ),
          expectedCPA: formatCurrencyNoDecimals(
            summaryData.expectedCPA,
            "USD",
            "en-US"
          ),
          expectedApplies: formatNumber(summaryData.expectedApplies),
          totalJobs: formatNumber(summaryData.totalJobs),
          originalJobs: formatNumber(summaryData.jobs?.originalJobs),
          expandedJobs: formatNumber(summaryData.jobs?.expandedJobs),
        };
      }
    } else if (
      !tableViewMode.isGraphView &&
      tableViewMode.tableDataMode === "PUBLISHER"
    ) {
      tableRowsData = mediaPlanData?.publisherData?.publisherWise || [];
      const summaryData = mediaPlanData?.publisherData?.publisherDataSummary;
      if (type === "row") {
        let rows = [];
        tableRowsData.forEach((row) => {
          rows.push({
            id: row.publisherId || `row-${Math.random()}`,
            publisherName: row.publisherName,
            pqs: formatNumber(row.pqs),
            budgetAllocated: formatCurrencyNoDecimals(
              row.budgetAllocated,
              "USD",
              "en-US"
            ),
            expectedCPA: formatCurrencyNoDecimals(
              row.expectedCPA,
              "USD",
              "en-US"
            ),
            expectedApplies: formatNumber(row.expectedApplies),
            expectedCPH: formatCurrencyNoDecimals(
              row.expectedCPH,
              "USD",
              "en-US"
            ),
            expectedHires: formatNumber(row.expectedHires),
          });
        });

        // Implement client-side pagination
        const startIndex = tableState.pageIndex * tableState.pageSize;
        const endIndex = startIndex + tableState.pageSize;

        // Update total records count
        if (tableState.totalRecords !== rows.length) {
          setTableState((prev) => ({
            ...prev,
            totalRecords: rows.length,
          }));
        }

        // Return paginated data
        return rows.slice(startIndex, endIndex);
      } else if (type === "subheaderData") {
        if (!summaryData) return null;

        return {
          publisherName: "Total",
          pqs: formatNumber(summaryData.pqs),
          budgetAllocated: formatCurrencyNoDecimals(
            summaryData.budgetAllocated,
            "USD",
            "en-US"
          ),
          expectedCPA: formatCurrencyNoDecimals(
            summaryData.expectedCPA,
            "USD",
            "en-US"
          ),
          expectedApplies: formatNumber(summaryData.expectedApplies),
          expectedCPH: formatCurrencyNoDecimals(
            summaryData.expectedCPH,
            "USD",
            "en-US"
          ),
          expectedHires: formatNumber(summaryData.expectedHires),
        };
      }
    }

    return [];
  };
  console.log(mediaPlanData, "mediaPlanData");

  const handleGenerateMediaPlan = () => {
    // Check if ATH% is required and provided
    let errors = {};
    const primaryGoalType = formState.perfomanceGoalsinput.primaryGoalType;
    const secondaryGoalType = formState.perfomanceGoalsinput.secondaryGoalType;

    // Find if CPH_Goal or HIRES is selected as either primary or secondary goal
    const requiresATH =
      primaryGoalType === "CPH_GOAL" ||
      primaryGoalType === "HIRES" ||
      secondaryGoalType === "CPH_GOAL" ||
      secondaryGoalType === "HIRES";

    // check if CTA% is provided or not is is always mandatory

    if (!formState.ctaPercentage || formState.ctaPercentage === "") {
      errors.ctaPercentage = "This Field is Mandatory";
    }
    // Check if ATH% is provided when required
    if (
      requiresATH &&
      (!formState.athPercentage || formState.athPercentage === "")
    ) {
      errors.athPercentage = "This Field is Mandatory";
    }

    // If there are validation errors, set them and return
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Clear any previous errors
    setFormErrors({});
    setMediaAnimationLoading(true);
    setCurrentAnimationStep(-1);
    // Start showing steps after a brief delay
    // Then progress through remaining steps one by one
    setTimeout(() => setCurrentAnimationStep(1), 2000);
    setTimeout(() => setCurrentAnimationStep(2), 4000);
    setTimeout(() => setCurrentAnimationStep(3), 6000);
    setTimeout(() => setCurrentAnimationStep(4), 8000);

    // Complete the animation and proceed with API call
    setTimeout(() => {
      setMediaAnimationLoading(false);
      // Call API to generate media plan
      generateMediaPlanAPI(postData);
    }, 9000);

    // Prepare data for API call
    const postData = {
      performanceInput: {
        primaryGoalType: formState.perfomanceGoalsinput.primaryGoalType || null,
        primaryGoalValue:
          Number(formState.perfomanceGoalsinput.primaryGoalValue) || 0,
        secondaryGoalType:
          formState.perfomanceGoalsinput.secondaryGoalType || null,
        secondaryGoalValue:
          Number(formState.perfomanceGoalsinput.secondaryGoalValue) || 0,
      },
      conversionInput: {
        ctaPercentage: Number(formState.ctaPercentage) || 0,
        athPercentage: Number(formState.athPercentage) || 0,
      },
      tradingStrategy: formState.tradingStrategy[0]?.value || "Balanced",
      additionalSettings: {
        easyApply: formState.easyApply || false,
        mojoApply: formState.mojoApply || false,
        titleExpansions: formState.titleExpansion || false,
        locationExpansions: formState.locationExpansion || false,
      },
    };

    // Call API to generate media plan
    generateMediaPlanAPI(postData);
  };

  const generateMediaPlanAPI = async (postData) => {
    setIsMediaPlanLoading(true);
    try {
      const response = await mediaPlannerClient.post(
        `/generate-report/${customerId}`,
        postData
      );

      if (response.status === 200) {
        // Handle successful response
        const apiResponse = response.data.data;
        setMediaPlanData(apiResponse);
        setOverallNumbers(apiResponse.publisherData.publisherDataSummary);

        // Update form state with the returned data if needed
        // This is similar to what you do in getMediaPlanForCustomerId
      } else {
        console.log("Failed to generate media plan");
      }
    } catch (error) {
      navigate("/error");
    } finally {
      setIsMediaPlanLoading(false);
    }
  };

  const IrisTableStyles = {
    "& .MuiTableContainer-root": {
      "& table": {
        border: "none !important",
        minWidth: "1000px",
        "& .MuiTableCell-root": {
          borderColor: "#EDF2F7 !important", // coolgray200
        },
        "& tbody tr td": {
          backgroundColor: "common.white",
        },
        "& th": {
          padding: "8px",
          px: 1.5,
        },
        "& tr": {
          "& th:last-child": {
            borderRight: "none !important",
          },
          "& td:last-child": {
            borderRight: "none !important",
          },
        },
      },
    },
    "& .MuiTableCell-root": {
      padding: "18px 24px",
      color: "text.darker",
    },

    "& .MuiTablePagination-root": {
      fontFamily: "San Francisco",
      fontWeight: "400 !important",
      lineHeight: "1.66 !important",
      fontSize: "12px !important",
      color: "plainGray.700",
    },
    "& .MuiTablePagination-selectLabel": {
      fontFamily: "San Francisco",
      fontWeight: "400 !important",
      lineHeight: "1.66 !important",
      fontSize: "12px !important",
      color: "plainGray.700",
    },
    "& .MuiTablePagination-select": {
      fontFamily: "San Francisco",
      fontWeight: "400 !important",
      lineHeight: "1.66 !important",
      fontSize: "12px !important",
      color: "plainGray.700",
    },
    "& .MuiTablePagination-displayedRows": {
      fontFamily: "San Francisco",
      fontWeight: "400 !important",
      lineHeight: "1.66 !important",
      fontSize: "12px !important",
      color: "plainGray.700",
    },
  };
  const getMediaPlanForCustomerId = async () => {
    setIsMediaPlanLoading(true);
    try {
      const response = await mediaPlannerClient.get(
        `/fetch-report/${customerId}`
      );
      if (response.status === 200) {
        let apiResponse = response.data.data;
        console.log(apiResponse, "apiResponse");
        setMediaPlanData(apiResponse);
        setFormState({
          ...formState,
          ctaPercentage:
            apiResponse?.generateReportInput?.conversionInput?.ctaPercentage?.toFixed(
              2
            ),
          athPercentage:
            apiResponse?.generateReportInput?.conversionInput?.athPercentage?.toFixed(
              2
            ),
          perfomanceGoalsinput: {
            primaryGoalType:
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType,
            primaryGoalValue:
              apiResponse?.generateReportInput?.performanceInput?.primaryGoalValue?.toFixed(
                2
              ),
            secondaryGoalType:
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType,
            secondaryGoalValue:
              apiResponse?.generateReportInput?.performanceInput?.secondaryGoalValue?.toFixed(
                2
              ),
          },
          tradingStrategy: [
            {
              display: apiResponse?.generateReportInput?.tradingStrategy,
              value: apiResponse?.generateReportInput?.tradingStrategy,
            },
          ],
          mojoApply:
            apiResponse?.generateReportInput?.additionalSettings?.mojoApply,
          easyApply:
            apiResponse?.generateReportInput?.additionalSettings?.easyApply,
          titleExpansion:
            apiResponse.generateReportInput?.additionalSettings
              ?.titleExpansions,
          locationExpansion:
            apiResponse?.generateReportInput?.additionalSettings
              ?.locationExpansions,
        });
        setOverallNumbers(apiResponse.publisherData.publisherDataSummary);
      }
    } catch (error) {
      setFormState({
        ctaPercentage: "",
        athPercentage: "",
        perfomanceGoalsinput: {
          primaryGoalType: null,
          primaryGoalValue: null,
          secondaryGoalType: null,
          secondaryGoalValue: null,
        },
        tradingStrategy: [{ display: "Balanced", value: "Balanced" }],
        campaignDuration: [
          {
            value: "30",
            label: "30 days",
          },
        ],
        mojoApply: false,
        easyApply: false,
        titleExpansion: false,
        locationExpansion: false,
      });
      setFormErrors({});
      setOverallNumbers(null);
      setMediaPlanData(null);
      navigate("/error");
    } finally {
      setIsMediaPlanLoading(false);
    }
  };

  useEffect(() => {
    if (customerId) {
      getMediaPlanForCustomerId();
    }
  }, [customerId]);
  useEffect(() => {
    setFormState({
      ...formState,
      ctaPercentage: "",
      athPercentage: "",
      perfomanceGoalsinput: {},
      tradingStrategy: [{ display: "Balanced", value: "Balanced" }],
      campaignDuration: [
        {
          value: "30",
          label: "30 days",
        },
      ],
      mojoApply: false,
      easyApply: false,
      titleExpansion: false,
      locationExpansion: false,
    });
    setFormErrors({});
    setOverallNumbers(null);
    setMediaPlanData(null);
  }, [isSMPDataLoading]);
  return (
    <Box
      className="MarketInsightsWrapper"
      sx={{
        ...IrisTableStyles,
        py: 3,
        px: 6,
        height: "calc(100vh - 56px)",
        display: "flex",
        flexDirection: "column",
        overflow: "auto",
      }}
    >
      {mediaAnimationLoading && (
        <MediaPlanAnimation currentStep={currentAnimationStep} />
      )}
      <Box
        className="HeaderContainer"
        sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 3 }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            gap: 1,
          }}
        >
          <Typography variant="subtitle1SemiBold" color="text.dark">
            Media Plan
          </Typography>
          <Divider sx={{ flex: 1 }} />
        </Box>
        <Typography variant="body1Medium" color="text.main">
          See how your budget is distributed across publishers and locations
        </Typography>
      </Box>
      {isMediaPlanLoading || isSMPDataLoading ? (
        <ConfigureSekleton />
      ) : (
        <ConfigureMediaPlan
          formState={formState}
          setFormState={setFormState}
          handleGenerateMediaPlan={handleGenerateMediaPlan}
          handleInputChange={handleInputChange}
          formErrors={formErrors}
          PerfomanceGoalMap={PerfomanceGoalMap}
        />
      )}

      {/* Conversion metrics and Performance goals */}
      {mediaPlanData && !isMediaPlanLoading && (
        <>
          <Box
            sx={{
              mt: 4,
              mb: 3,
              p: 3,
              backgroundColor: "white",
              borderRadius: "12px",
              border: "1px solid",
              borderColor: "border.light",
            }}
          >
            <Typography
              variant="subtitle2SemiBold"
              color="text.darker"
              sx={{ mb: 3 }}
            >
              Overall numbers
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: overallNumbers?.expectedCPH ? 7.5 : 10,
                overflowX: "scroll",
                width: "100%",
              }}
            >
              {/* Expected clicks */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <ExpectedClickIcon color="#F57C00" />
                <Typography
                  variant="body1Regular"
                  color="text.main"
                  sx={{ whiteSpace: "nowrap" }}
                >
                  Expected clicks
                </Typography>
                <Typography variant="subtitle1Semibold" color="text.darker">
                  {formatNumber(overallNumbers?.clicks)}
                </Typography>
              </Box>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ height: "48px", alignSelf: "center" }}
              />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <AdsClickOutlinedIcon sx={{ color: "#673AB7", fontSize: 24 }} />
                <Typography
                  variant="body1Regular"
                  color="text.main"
                  sx={{ whiteSpace: "nowrap" }}
                >
                  Expected CPC
                </Typography>
                <Typography variant="subtitle1Semibold" color="text.darker">
                  {formatCurrencyNoDecimals(
                    overallNumbers?.expectedCPC ?? 0,
                    "USD",
                    "en-US"
                  )}
                </Typography>
              </Box>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ height: "48px", alignSelf: "center" }}
              />
              {/* Expected applies */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <AssignmentOutlinedIcon
                  sx={{ color: "success.main", fontSize: 24 }}
                />
                <Typography
                  variant="body1Regular"
                  color="text.main"
                  sx={{ whiteSpace: "nowrap" }}
                >
                  Expected applies
                </Typography>
                <Typography variant="subtitle1Semibold" color="text.darker">
                  {formatNumber(overallNumbers?.expectedApplies)}
                </Typography>
              </Box>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ height: "48px", alignSelf: "center" }}
              />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <PaymentsOutlinedIcon
                  sx={{ color: "info.dark", fontSize: 24 }}
                />
                <Typography
                  variant="body1Regular"
                  color="text.main"
                  sx={{ whiteSpace: "nowrap" }}
                >
                  Expected CPA
                </Typography>
                <Typography variant="subtitle1Semibold" color="text.darker">
                  {formatCurrencyNoDecimals(
                    overallNumbers?.expectedCPA,
                    "USD",
                    "en-US"
                  )}
                </Typography>
              </Box>
              {overallNumbers?.expectedHires && (
                <>
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ height: "48px", alignSelf: "center" }}
                  />
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 1,
                    }}
                  >
                    <GroupOutlinedIcon
                      sx={{ color: "#283593", fontSize: 24 }}
                    />
                    <Typography
                      variant="body1Regular"
                      color="text.main"
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      Expected hires
                    </Typography>
                    <Typography variant="subtitle1Semibold" color="text.darker">
                      {formatNumber(overallNumbers?.expectedHires)}
                    </Typography>
                  </Box>
                </>
              )}

              {/* Expected CPA */}

              {overallNumbers?.expectedCPH && (
                <>
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ height: "48px", alignSelf: "center" }}
                  />
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 1,
                    }}
                  >
                    <AttachMoneyIcon
                      sx={{ color: "error.main", fontSize: 24 }}
                    />
                    <Typography
                      variant="body1Regular"
                      color="text.main"
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      Expected CPH
                    </Typography>
                    <Typography variant="subtitle1Semibold" color="text.darker">
                      {formatCurrencyNoDecimals(
                        overallNumbers?.expectedCPH,
                        "USD",
                        "en-US"
                      )}
                    </Typography>
                  </Box>
                </>
              )}
            </Box>
          </Box>
        </>
      )}
      <Box
        sx={{
          py: 2.5,
          px: 3,
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid",
          borderColor: "border.light",
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
        }}
      >
        <Box
          className="mediaPlanTableHeader"
          sx={{ display: "flex", justifyContent: "space-between" }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="subtitle2SemiBold" color="text.darker">
              Media plan
            </Typography>
            {tableViewMode.tableDataMode === "PUBLISHER" && (
              <BooleanSelect
                options={[
                  { display: "Tabular data", value: false },
                  { display: "Graphical data", value: true },
                ]}
                value={{
                  display: tableViewMode.isGraphView
                    ? "Graphical data"
                    : "Tabular data",
                  value: tableViewMode.isGraphView,
                }}
                onChange={(option) => {
                  setTableViewMode((prev) => ({
                    ...prev,
                    isGraphView: option.value,
                  }));
                  // Force table to re-render
                  setTableKey((prevKey) => prevKey + 1);
                }}
              />
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              border: "1px solid",
              borderColor: "border.light",
              borderRadius: "4px",
            }}
          >
            <Button
              variant="text"
              sx={{
                borderRight: "1px solid",
                borderColor: "border.light",
                borderRadius: "4px 0 0 4px",
                px: 2,
                backgroundColor:
                  tableViewMode.tableDataMode === "CAMPAIGN"
                    ? "background.light"
                    : "white",
              }}
              onClick={() =>
                setTableViewMode({
                  isGraphView: false,
                  tableDataMode: "CAMPAIGN",
                })
              }
            >
              <Typography
                variant={
                  tableViewMode.tableDataMode === "CAMPAIGN"
                    ? "body1SemiBold"
                    : "body1Medium"
                }
                color={
                  tableViewMode.tableDataMode === "CAMPAIGN"
                    ? "text.dark"
                    : "text.main"
                }
              >
                Campaign
              </Typography>
            </Button>
            <Button
              variant="text"
              sx={{
                color:
                  tableViewMode.tableDataMode === "PUBLISHER"
                    ? "text.dark"
                    : "text.main",
                px: 2,
                backgroundColor:
                  tableViewMode.tableDataMode === "PUBLISHER"
                    ? "background.light"
                    : "white",
              }}
              onClick={() =>
                setTableViewMode({
                  isGraphView: false,
                  tableDataMode: "PUBLISHER",
                })
              }
            >
              <Typography
                variant={
                  tableViewMode.tableDataMode === "PUBLISHER"
                    ? "body1SemiBold"
                    : "body1Medium"
                }
                color={
                  tableViewMode.tableDataMode === "PUBLISHER"
                    ? "text.dark"
                    : "text.main"
                }
              >
                Publisher
              </Typography>
            </Button>
          </Box>
        </Box>

        {tableViewMode.isGraphView ? (
          <PieChart mediaPlanData={mediaPlanData} />
        ) : (
          <IrisTable
            key={tableKey}
            rows={generateTableRows("row")}
            columns={getTableColumns()}
            subHeaderData={generateTableRows("subheaderData")}
            isTableLoading={isMediaPlanLoading}
            isPagination={true}
            pageIndex={tableState.pageIndex}
            totalRecords={tableState.totalRecords}
            pageSize={tableState.pageSize}
            onPageChange={(pageIndex) =>
              setTableState((prevState) => ({
                ...prevState,
                pageIndex: pageIndex,
              }))
            }
            onPageSizeChange={(pageSize) =>
              setTableState((prevState) => ({
                ...prevState,
                pageSize: pageSize,
              }))
            }
            noResultComponent={<EmptyTableResults />}
            tableStyle={{
              tableBox: {
                border: "none",
                borderTop: "1px solid",
                borderColor: "border.light",
              },
              Typography: {},
              tablePagination: {
                backgroundColor: "#FFFFFF",
                borderRadius: "0 0 12px 12px",
                borderTop: "1px solid",
                borderColor: "coolGray.200",
              },
            }}
            applyTableCellBorder
          />
        )}
      </Box>
    </Box>
  );
};

export default MediaPlanSMP;
