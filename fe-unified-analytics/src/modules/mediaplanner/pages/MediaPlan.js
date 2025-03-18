import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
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
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PaymentsIcon from "@mui/icons-material/Payments";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import { validateFormInputs } from "../components/MediaPlanValidation";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EmptyTableResults from "../components/EmptyTableResults";
import BooleanSelect from "../components/BooleanSelect";
import PieChart from "../components/PieChart";
import ConfigureSekleton from "../components/ConfigureSekleton";
import {
  tableColumnsCampaign,
  tableColumnsPublisher,
} from "../components/TableColumnsMediaPlan";

const MediaPlanSMP = () => {
  const { isSMPDataLoading } = useGlobalDataStore(
    useShallow((state) => ({
      isSMPDataLoading: state.isSMPDataLoading,
    }))
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const customerId = searchParams.get("customerId");
  const [anchorEl, setAnchorEl] = useState(null);
  const openGoalMenu = Boolean(anchorEl);
  const [formState, setFormState] = useState({
    ctaPercentage: "",
    athPercentage: "",
    perfomanceGoalsinput: {
      primaryGoalType: "BUDGET",
      primaryGoalValue: null,
      secondaryGoalType: "APPLIES_GOAL",
      secondaryGoalValue: "",
    },
    tradingStrategy: [{ display: "Balanced", value: "Balanced" }],
    campaignDuration: [
      {
        value: "15",
        label: "15 days",
      },
    ],
    mojoApply: false,
    easyApply: false,
    titleExpansion: false,
    locationExpansion: false,
  });
  const [formErrors, setFormErrors] = useState({});
  const [hoveredField, setHoveredField] = useState(null);
  const [overallNumbers, setOverallNumbers] = useState(null);
  const [mediaPlanData, setMediaPlanData] = useState(null);
  const [showMoreSettings, setShowMoreSettings] = useState(false);
  const [isMediaPlanLoading, setIsMediaPlanLoading] = useState(false);
  const [tableViewMode, setTableViewMode] = useState({
    isGraphView: false,
    tableDataMode: "CAMPAIGN",
  });
  const handleInputChange = (e, field) => {
    setFormState((prevState) => ({
      ...prevState,
      [field]: e.target.value,
    }));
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
    let summaryData = null;

    console.log("Generating table rows for mode:", tableViewMode.tableDataMode);

    if (
      !tableViewMode.isGraphView &&
      tableViewMode.tableDataMode === "CAMPAIGN"
    ) {
      tableRowsData = mediaPlanData?.campaignData?.campaignWiseData || [];
      summaryData = mediaPlanData?.campaignData?.campaignDataSummary;

      if (type === "row") {
        let rows = [];
        tableRowsData.forEach((row) => {
          rows.push({
            id: row.campaignId || `row-${Math.random()}`,
            campaignName: row.campaignName,
            budgetAllocated: formatCurrency(
              row.budgetAllocated,
              "USD",
              "en-US"
            ),
            expectedCPA: formatCurrency(row.expectedCPA, "USD", "en-US"),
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
          budgetAllocated: formatCurrency(
            summaryData.budgetAllocated,
            "USD",
            "en-US"
          ),
          expectedCPA: formatCurrency(summaryData.expectedCPA, "USD", "en-US"),
          expectedApplies: formatNumber(summaryData.expectedApplies),
          totalJobs: formatNumber(summaryData.totalJobs),
          originalJobs: formatNumber(summaryData.originalJobs),
          expandedJobs: formatNumber(summaryData.expandedJobs),
        };
      }
    } else if (
      !tableViewMode.isGraphView &&
      tableViewMode.tableDataMode === "PUBLISHER"
    ) {
      tableRowsData = mediaPlanData?.publisherData?.publisherWise || [];
      summaryData = mediaPlanData?.publisherData?.publisherDataSummary;

      if (type === "row") {
        let rows = [];
        tableRowsData.forEach((row) => {
          rows.push({
            id: row.publisherId || `row-${Math.random()}`,
            publisherName: row.publisherName,
            pqs: formatNumber(row.pqs),
            budgetAllocated: formatCurrency(
              row.budgetAllocated,
              "USD",
              "en-US"
            ),
            expectedCPA: formatCurrency(row.expectedCPA, "USD", "en-US"),
            expectedApplies: formatNumber(row.expectedApplies),
            expectedCPH: formatCurrency(row.expectedCPH, "USD", "en-US"),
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
          budgetAllocated: formatCurrency(
            summaryData.budgetAllocated,
            "USD",
            "en-US"
          ),
          expectedCPA: formatCurrency(summaryData.expectedCPA, "USD", "en-US"),
          expectedApplies: formatNumber(summaryData.expectedApplies),
          expectedCPH: formatCurrency(summaryData.expectedCPH, "USD", "en-US"),
          expectedHires: formatNumber(summaryData.expectedHires),
        };
      }
    }

    return [];
  };
  console.log(mediaPlanData, "mediaPlanData");
  const StyledDivider = (props) => {
    return (
      <Divider
        {...props}
        orientation="vertical"
        flexItem
        sx={{ height: "40px", alignSelf: "flex-end" }}
      />
    );
  };
  const handleGenerateMediaPlan = () => {
    const validationResult = validateFormInputs(formState);

    if (!validationResult.isValid) {
      setFormErrors(validationResult.errors);
      return;
    }

    // Clear any previous errors
    setFormErrors({});

    // Proceed with generating the media plan
    // Your existing code for generating the plan...
    console.log("Generating media plan with:", formState);
  };
  const textFieldMPStyle = {
    width: "180px",
    "& .MuiInputBase-root": {
      paddingLeft: "12px",
      backgroundColor: "white",
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "coolGray.200",
      borderRadius: "4px",
    },
    "& .MuiInputBase-input": {
      paddingLeft: "0px",
    },
  };

  const handleAddGoal = (goalType) => {
    // Create a copy of the current performance goals
    const updatedGoals = { ...formState.perfomanceGoalsinput };

    // If there's no secondary goal yet, add it as secondary
    if (!updatedGoals.secondaryGoalType) {
      updatedGoals.secondaryGoalType = goalType;
      updatedGoals.secondaryGoalValue = "";
    }
    // If there's already a secondary goal, we could add a tertiary goal or replace one
    // For simplicity, we'll just replace the secondary goal
    else {
      updatedGoals.secondaryGoalType = goalType;
      updatedGoals.secondaryGoalValue = "";
    }

    setFormState({
      ...formState,
      perfomanceGoalsinput: updatedGoals,
    });

    setAnchorEl(null); // Close the menu
  };
  const IrisTableStyles = {
    "& .MuiTableContainer-root": {
      "& table": {
        border: "none !important",
        minWidth: "1000px",
        "& .MuiTableCell-root": {
          borderColor: "#EDF2F7 !important", // coolgray200
        },
        "& tbody tr:nth-child(even) td": {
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
      padding: "12px 16px",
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
        setMediaPlanData(apiResponse);
        setFormState({
          ...formState,
          ctaPercentage:
            apiResponse.generateReportInput.conversionInput.ctaPercentage,
          athPercentage:
            apiResponse.generateReportInput.conversionInput.athPercentage,
          perfomanceGoalsinput:
            apiResponse.generateReportInput.performanceInput,
          tradingStrategy: [
            {
              display: apiResponse.generateReportInput.tradingStrategy,
              value: apiResponse.generateReportInput.tradingStrategy,
            },
          ],
          mojoApply:
            apiResponse.generateReportInput?.additionalSettings?.mojoApply,
          easyApply:
            apiResponse.generateReportInput?.additionalSettings?.easyApply,
          titleExpansion:
            apiResponse.generateReportInput?.additionalSettings
              ?.titleExpansions,
          locationExpansion:
            apiResponse.generateReportInput?.additionalSettings
              ?.locationExpansions,
        });
        setOverallNumbers(apiResponse.publisherData.publisherDataSummary);
      } else {
        console.log("No data found");
      }
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsMediaPlanLoading(false);
    }
  };
  const PerfomanceGoalMap = [
    { display: "Budget", value: "BUDGET", isCurrency: true },
    { display: "Applies", value: "APPLIES_GOAL", isCurrency: false },
    { display: "CPA Goal", value: "CPA_GOAL", isCurrency: true },
    { display: "Hires", value: "HIRES", isCurrency: false },
    { display: "CPH Goal", value: "CPH_GOAL", isCurrency: true },
  ];
  useEffect(() => {
    if (customerId) {
      getMediaPlanForCustomerId();
    }
  }, [customerId]);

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
      {isMediaPlanLoading || isSMPDataLoading ? (
        <ConfigureSekleton />
      ) : (
        <>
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
          <Box>
            <Box
              sx={{
                px: 3,
                py: 2.5,
                backgroundColor: "white",
                borderTopLeftRadius: "12px",
                borderTopRightRadius: "12px",
                border: "1px solid",
                borderColor: "border.light",
                borderBottom: "none",
              }}
            >
              <Typography variant="subtitle2SemiBold" color="text.darker">
                Configure your media plan
              </Typography>
              <Typography variant="body1Medium" color="text.main">
                Choose a performance goal to see real-time adjustments to your
                media plan.
              </Typography>
            </Box>
            <Box
              className="ConversionmetricGoalsContainer"
              sx={{
                display: "flex",
                flexDirection: "row",
                border: "1px solid",
                borderColor: "border.light",
                backgroundColor: "background.light",
                borderBottom: "none",
              }}
            >
              <Typography
                variant="body2SemiBold"
                color="text.main"
                sx={{
                  flex: "40%",
                  px: 3,
                  py: 1,
                  borderRight: "1px solid",
                  borderColor: "border.light",
                }}
              >
                CONVERSION METRICS
              </Typography>

              <Typography
                variant="body2SemiBold"
                color="text.main"
                sx={{ flex: "60%", px: 3, py: 1 }}
              >
                PERFORMANCE GOALS
              </Typography>
            </Box>

            {/* Conversion metrics inputs */}
            <Box
              className="ConversionmetricInputGoalsContainer"
              sx={{
                display: "flex",
                flexDirection: "row",
                border: "1px solid",
                borderColor: "border.light",
                backgroundColor: "white",
                borderBottom: "none",
              }}
            >
              <Box
                sx={{
                  flex: "40%",
                  px: 3,
                  py: 1,
                  borderRight: "1px solid",
                  borderColor: "border.light",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "baseline",
                  gap: 2,
                }}
              >
                <IrisTextField
                  key="ctaPercentage"
                  className="CTA%_BOX"
                  placeholder="CTA%"
                  fieldLabel="CTA%"
                  value={formState.ctaPercentage}
                  onChange={(e) => handleInputChange(e, "ctaPercentage")}
                  sx={textFieldMPStyle}
                  mergeHelperTextElement={false}
                  fieldLabelVariant="body2Medium"
                  fieldLabelColor="text.dark"
                />
                <StyledDivider />
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography variant="body2Medium" color="text.dark">
                      ATH%
                    </Typography>
                    <Typography variant="body2Regular" color="primary.main">
                      Clear
                    </Typography>
                  </Box>
                  <IrisTextField
                    key="athPercentage"
                    className="ATH%_BOX"
                    placeholder="Enter ATH%"
                    value={formState.athPercentage}
                    onChange={(e) => handleInputChange(e, "athPercentage")}
                    sx={textFieldMPStyle}
                    mergeHelperTextElement={false}
                  />
                </Box>
              </Box>

              {/* Performance goals inputs */}
              <Box
                sx={{
                  flex: "60%",
                  px: 3,
                  py: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                {formState.perfomanceGoalsinput.primaryGoalType && (
                  <IrisTextField
                    key={formState.perfomanceGoalsinput.primaryGoalType}
                    fieldLabel={
                      PerfomanceGoalMap.find(
                        (goal) =>
                          goal.value ===
                          formState.perfomanceGoalsinput.primaryGoalType
                      )?.display
                    }
                    placeholder={
                      PerfomanceGoalMap.find(
                        (goal) =>
                          goal.value ===
                          formState.perfomanceGoalsinput.primaryGoalType
                      )?.isCurrency
                        ? "Enter"
                        : ""
                    }
                    value={formState.perfomanceGoalsinput.primaryGoalValue}
                    onChange={(e) =>
                      handleInputChange(
                        e,
                        "perfomanceGoalsinput.primaryGoalValue"
                      )
                    }
                    onMouseEnter={() =>
                      setHoveredField("perfomanceGoalsinput.primaryGoalValue")
                    }
                    onMouseLeave={() => setHoveredField(null)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Typography variant="body1SemiBold" color="icon.main">
                            $
                          </Typography>
                        </InputAdornment>
                      ),
                      endAdornment:
                        hoveredField ===
                        "perfomanceGoalsinput.primaryGoalValue" ? (
                          <InputAdornment position="end">
                            <DeleteOutlineOutlinedIcon
                              sx={{
                                color: "icon.dark",
                                height: "20px",
                                width: "20px",
                              }}
                            />
                          </InputAdornment>
                        ) : null,
                    }}
                    sx={textFieldMPStyle}
                    mergeHelperTextElement={false}
                    fieldLabelVariant="body2Medium"
                    fieldLabelColor="text.dark"
                  />
                )}

                {formState.perfomanceGoalsinput.secondaryGoalType && (
                  <>
                    <StyledDivider />
                    <IrisTextField
                      key={formState.perfomanceGoalsinput.secondaryGoalType}
                      fieldLabel={
                        PerfomanceGoalMap.find(
                          (goal) =>
                            goal.value ===
                            formState.perfomanceGoalsinput.secondaryGoalType
                        )?.display
                      }
                      placeholder={
                        PerfomanceGoalMap.find(
                          (goal) =>
                            goal.value ===
                            formState.perfomanceGoalsinput.secondaryGoalType
                        )?.isCurrency
                          ? "Enter"
                          : ""
                      }
                      value={formState.perfomanceGoalsinput.secondaryGoalValue}
                      onChange={(e) =>
                        handleInputChange(
                          e,
                          "perfomanceGoalsinput.secondaryGoalValue"
                        )
                      }
                      onMouseEnter={() =>
                        setHoveredField(
                          "perfomanceGoalsinput.secondaryGoalValue"
                        )
                      }
                      onMouseLeave={() => setHoveredField(null)}
                      InputProps={{
                        endAdornment:
                          hoveredField ===
                          "perfomanceGoalsinput.secondaryGoalValue" ? (
                            <InputAdornment position="end">
                              <DeleteOutlineOutlinedIcon
                                sx={{
                                  color: "icon.dark",
                                  height: "20px",
                                  width: "20px",
                                }}
                              />
                            </InputAdornment>
                          ) : null,
                      }}
                      sx={textFieldMPStyle}
                      mergeHelperTextElement={false}
                      fieldLabelVariant="body2Medium"
                      fieldLabelColor="text.dark"
                    />
                  </>
                )}

                <Button
                  variant="text"
                  size="small"
                  sx={{ color: "primary.main" }}
                  startIcon={<Typography variant="body2Medium">+</Typography>}
                  onClick={(event) => setAnchorEl(event.currentTarget)}
                >
                  Add goal
                </Button>
              </Box>
            </Box>
            <Menu
              anchorEl={anchorEl}
              open={openGoalMenu}
              onClose={() => setAnchorEl(null)}
              PaperProps={{
                sx: {
                  mt: 1,
                  width: 200,
                  boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
                },
              }}
            >
              <Typography
                variant="body2SemiBold"
                sx={{ px: 2, py: 1, color: "text.main" }}
              >
                Add Performance Goal
              </Typography>
              <Divider />
              {PerfomanceGoalMap.filter(
                (goal) =>
                  goal.value !==
                    formState.perfomanceGoalsinput.primaryGoalType &&
                  goal.value !==
                    formState.perfomanceGoalsinput.secondaryGoalType
              ).map((goal) => (
                <MenuItem
                  key={goal.value}
                  onClick={() => handleAddGoal(goal.value)}
                  sx={{ py: 1 }}
                >
                  <Typography variant="body1Medium">{goal.display}</Typography>
                </MenuItem>
              ))}
            </Menu>

            {/* Campaign Strategy */}
            <Box
              className="CampaignStrategyContainer"
              sx={{
                display: "flex",
                flexDirection: "row",
                border: "1px solid",
                borderColor: "border.light",
                backgroundColor: "background.light",
                borderBottom: "none",
              }}
            >
              <Typography
                variant="body2SemiBold"
                color="text.main"
                sx={{
                  px: 3,
                  py: 1,
                }}
              >
                CAMPAIGN STRATEGY
              </Typography>
            </Box>

            {/* Trading Strategy */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                border: "1px solid",
                borderColor: "border.light",
                backgroundColor: "white",
              }}
            >
              <Box
                sx={{
                  borderBottom: "1px solid",
                  borderColor: "border.light",
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 3,
                }}
              >
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
                >
                  <Typography variant="body2Medium" color="text.dark">
                    Trading strategy
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <IrisSelect
                      options={[
                        { display: "Balanced", value: "Balanced" },
                        { display: "Aggressive", value: "Aggressive" },
                        { display: "Conservative", value: "Conservative" },
                      ]}
                      selectedValues={formState.tradingStrategy}
                      onSelect={(opt) =>
                        setFormState((prevState) => ({
                          ...prevState,
                          tradingStrategy: opt,
                        }))
                      }
                      width={"180px"}
                      placeholder="Select strategy"
                      mergeHelperTextElement={false}
                      sx={{ backgroundColor: "#ffffff" }}
                    />

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <StyledDivider />
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          width: "180px",
                        }}
                      >
                        <Typography variant="body2Medium" color="text.dark">
                          Mojo Apply
                        </Typography>
                        <Box
                          sx={{
                            width: 40,
                            height: 20,
                            bgcolor: formState.mojoApply
                              ? "primary.main"
                              : "grey.300",
                            borderRadius: 10,
                            position: "relative",
                            cursor: "pointer",
                            transition: "background-color 0.3s",
                          }}
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              mojoApply: !prev.mojoApply,
                            }))
                          }
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              width: 16,
                              height: 16,
                              bgcolor: "white",
                              borderRadius: "50%",
                              top: 2,
                              left: formState.mojoApply ? 22 : 2,
                              transition: "left 0.3s",
                            }}
                          />
                        </Box>
                      </Box>
                      <StyledDivider />
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          width: "180px",
                        }}
                      >
                        <Typography variant="body2Medium" color="text.dark">
                          EasyApply
                        </Typography>
                        <Box
                          sx={{
                            width: 40,
                            height: 20,
                            bgcolor: formState.easyApply
                              ? "primary.main"
                              : "grey.300",
                            borderRadius: 10,
                            position: "relative",
                            cursor: "pointer",
                            transition: "background-color 0.3s",
                          }}
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              easyApply: !prev.easyApply,
                            }))
                          }
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              width: 16,
                              height: 16,
                              bgcolor: "white",
                              borderRadius: "50%",
                              top: 2,
                              left: formState.easyApply ? 22 : 2,
                              transition: "left 0.3s",
                            }}
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Button
                  variant="text"
                  size="small"
                  sx={{
                    color: "primary.main",
                    alignSelf: "flex-start",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                  }}
                  onClick={() => setShowMoreSettings(!showMoreSettings)}
                >
                  <Typography variant="body2Medium">More settings</Typography>
                  {!showMoreSettings ? (
                    <ExpandMoreIcon />
                  ) : (
                    <ChevronRightIcon />
                  )}
                </Button>
                {showMoreSettings && (
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
                  >
                    <Typography variant="body2Medium" color="text.dark">
                      Campaign duration
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        gap: 2,
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        <IrisSelect
                          options={[
                            { display: "15 days", value: "15" },
                            { display: "30 days", value: "30" },
                            { display: "60 days", value: "60" },
                          ]}
                          selectedValues={formState.campaignDuration}
                          onSelect={(opt) =>
                            setFormState((prevState) => ({
                              ...prevState,
                              campaignDuration: opt,
                            }))
                          }
                          width={"180px"}
                          placeholder="Select duration"
                          mergeHelperTextElement={false}
                          sx={{ backgroundColor: "#ffffff" }}
                        />
                      </Box>
                      <StyledDivider />
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          width: "180px",
                        }}
                      >
                        <Typography variant="body2Medium" color="text.dark">
                          Title expansion
                        </Typography>
                        <Box
                          sx={{
                            width: 40,
                            height: 20,
                            bgcolor: formState.titleExpansion
                              ? "primary.main"
                              : "grey.300",
                            borderRadius: 10,
                            position: "relative",
                            cursor: "pointer",
                            transition: "background-color 0.3s",
                          }}
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              titleExpansion: !prev.titleExpansion,
                            }))
                          }
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              width: 16,
                              height: 16,
                              bgcolor: "white",
                              borderRadius: "50%",
                              top: 2,
                              left: formState.titleExpansion ? 22 : 2,
                              transition: "left 0.3s",
                            }}
                          />
                        </Box>
                      </Box>
                      <StyledDivider />
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          width: "180px",
                        }}
                      >
                        <Typography variant="body2Medium" color="text.dark">
                          Location expansion
                        </Typography>
                        <Box
                          sx={{
                            width: 40,
                            height: 20,
                            bgcolor: formState.locationExpansion
                              ? "primary.main"
                              : "grey.300",
                            borderRadius: 10,
                            position: "relative",
                            cursor: "pointer",
                            transition: "background-color 0.3s",
                          }}
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              locationExpansion: !prev.locationExpansion,
                            }))
                          }
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              width: 16,
                              height: 16,
                              bgcolor: "white",
                              borderRadius: "50%",
                              top: 2,
                              left: formState.locationExpansion ? 22 : 2,
                              transition: "left 0.3s",
                            }}
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 2,
                  p: 2,
                }}
              >
                <Button
                  variant="outlined"
                  sx={{
                    minWidth: "100px",
                    borderColor: "border.main",
                    color: "text.main",
                  }}
                >
                  Reset
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    minWidth: "100px",
                    bgcolor: "primary.main",
                    color: "white",
                  }}
                  onClick={handleGenerateMediaPlan}
                >
                  Generate
                </Button>
              </Box>
            </Box>
          </Box>
        </>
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

            <Box sx={{ display: "flex", gap: 10 }}>
              {/* Expected clicks */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <AdsClickIcon sx={{ color: "warning.main", fontSize: 24 }} />
                <Typography variant="body2Medium" color="text.light">
                  Expected clicks
                </Typography>
                <Typography variant="h6" color="text.dark" fontWeight="bold">
                  {formatNumber(overallNumbers?.clicks)}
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
                <AssignmentIcon sx={{ color: "success.main", fontSize: 24 }} />
                <Typography variant="body2Medium" color="text.light">
                  Expected applies
                </Typography>
                <Typography variant="h6" color="text.dark" fontWeight="bold">
                  {formatNumber(overallNumbers?.expectedApplies)}
                </Typography>
              </Box>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ height: "48px", alignSelf: "center" }}
              />
              {/* Expected CPA */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <PaymentsIcon sx={{ color: "info.dark", fontSize: 24 }} />
                <Typography variant="body2Medium" color="text.light">
                  Expected CPA
                </Typography>
                <Typography variant="h6" color="text.dark" fontWeight="bold">
                  {formatCurrency(overallNumbers?.expectedCPA, "USD", "en-US")}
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
                <AttachMoneyIcon sx={{ color: "error.main", fontSize: 24 }} />
                <Typography variant="body2Medium" color="text.light">
                  Expected CPH
                </Typography>
                <Typography variant="h6" color="text.dark" fontWeight="bold">
                  {formatCurrency(overallNumbers?.expectedCPH, "USD", "en-US")}
                </Typography>
              </Box>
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
                borderRadius: "12px",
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
