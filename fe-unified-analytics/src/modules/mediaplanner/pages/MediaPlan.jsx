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
  Snackbar,
  Alert,
  InputAdornment,
} from "@mui/material";
import {
  IrisTable,
  formatNumber,
  formatCurrency,
  IrisTextField,
} from "@joveo/react-iris";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import SearchIcon from "@mui/icons-material/Search";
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
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import EmptyTableSVG from "../components/Nodata";
import { DownloadReport } from "../components/DownloadReport";
import Filter from "../components/filters";

// Campaign Duration Options mapping
export const CAMPAIGN_DURATION_OPTIONS = [
  { display: "7 days", value: "WEEKLY" },
  { display: "30 days", value: "MONTHLY" },
  { display: "1 year", value: "YEARLY" },
];

// Helper function to map backend enum value to IrisSelect option array
const mapDurationValueToOption = (value) => {
  const option = CAMPAIGN_DURATION_OPTIONS.find((opt) => opt.value === value);
  return option ? [option] : [CAMPAIGN_DURATION_OPTIONS[1]]; // Default to MONTHLY if not found
};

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
    campaignDuration: mapDurationValueToOption("MONTHLY"),
    mojoApply: false,
    easyApply: false,
    titleExpansion: false,
    locationExpansion: false,
    defaultCtaPercentage: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [overallNumbers, setOverallNumbers] = useState(null);
  const [mediaPlanData, setMediaPlanData] = useState(null);
  const [filteredCampaignData, setFilteredCampaignData] = useState(null);
  const [isMediaPlanLoading, setIsMediaPlanLoading] = useState(true);
  const [tableViewMode, setTableViewMode] = useState({
    isGraphView: false,
    tableDataMode: "CAMPAIGN",
  });
  const [mediaAnimationLoading, setMediaAnimationLoading] = useState(false);
  const [currentAnimationStep, setCurrentAnimationStep] = useState(-1);
  const [snackBarstate, setSnackBarState] = useState({
    open: false,
    message: "",
    type: "",
  });
  const [clientDetails, setClientDetails] = useState(null);
  const [publisherSearch, setPublisherSearch] = useState("");
  const formatCurrencyNoDecimals = (
    value,
    currency = "USD",
    locale = "en-US"
  ) => {
    // Round the value to 0 decimal places
    const uptoTwoDecimalPlaces = Math.round(value * 100) / 100;
    return formatCurrency(uptoTwoDecimalPlaces, currency, locale);
  };
  const requiresATH = () => {
    const primaryGoalType = formState.perfomanceGoalsinput.primaryGoalType;
    const secondaryGoalType = formState.perfomanceGoalsinput.secondaryGoalType;
    const primaryGoalValue = formState.perfomanceGoalsinput.primaryGoalValue;
    const secondaryGoalValue =
      formState.perfomanceGoalsinput.secondaryGoalValue;

    // Initialize variables to track if each goal requires ATH and if its value is missing
    let primaryRequiresATH =
      primaryGoalType === "CPH_GOAL" || primaryGoalType === "HIRES";
    let secondaryRequiresATH =
      secondaryGoalType === "CPH_GOAL" || secondaryGoalType === "HIRES";

    // Check if primary goal requires ATH and has missing/invalid value
    const isPrimaryValueMissing =
      primaryRequiresATH &&
      (primaryGoalValue === "" ||
        primaryGoalValue === 0 ||
        primaryGoalValue === null ||
        primaryGoalValue === undefined);

    // Check if secondary goal requires ATH and has missing/invalid value
    const isSecondaryValueMissing =
      secondaryRequiresATH &&
      (secondaryGoalValue === "" ||
        secondaryGoalValue === 0 ||
        secondaryGoalValue === null ||
        secondaryGoalValue === undefined);
    const doesRequireATh = primaryRequiresATH || secondaryRequiresATH;

    // Return true (show error) if any goal that requires ATH is missing its value
    return doesRequireATh && !isPrimaryValueMissing && !isSecondaryValueMissing;
  };

  const handleInputChange = (e, field) => {
    const { value } = e.target;
    const primaryGoalType = formState?.perfomanceGoalsinput?.primaryGoalType;
    const secondaryGoalType =
      formState?.perfomanceGoalsinput?.secondaryGoalType;
    const primaryGoalValue = formState?.perfomanceGoalsinput?.primaryGoalValue;
    const secondaryGoalValue =
      formState?.perfomanceGoalsinput?.secondaryGoalValue;

    // Check if input is empty
    // Handle percentage fields (ctaPercentage, athPercentage)
    if (field === "ctaPercentage" || field === "athPercentage") {
      if (field === "athPercentage" && requiresATH() && value === "") {
        setFormErrors((prev) => ({
          ...prev,
          [field]: "This field is mandatory",
        }));
        updateFormState(field, value);
        return;
      } else if (field === "athPercentage" && value === "") {
        updateFormState(field, value);
        setFormErrors((prev) => ({
          ...prev,
          [field]: null,
        }));
        return;
      }

      if (field === "ctaPercentage" && value === "") {
        // Allow empty values
        updateFormState(field, value);
        setFormErrors((prev) => ({
          ...prev,
          [field]: "This field is mandatory",
        }));
        return;
      }
      if (/^\d*\.?\d{0,1}$/.test(value)) {
        // Convert to number if it's a valid decimal number, otherwise keep as empty string
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue === 0) {
          updateFormState(field, value);
          setFormErrors((prev) => ({
            ...prev,
            [field]: "This field cannot be 0",
          }));
          return;
        }
        if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
          updateFormState(field, value);
          setFormErrors((prev) => ({
            ...prev,
            [field]: null,
          }));
        }
      }

      // Validate if it's a number and within 0-100 range
      else {
        return;
      }
      return;
    }

    // Handle performance goal values
    if (field.includes("perfomanceGoalsinput")) {
      if (value === "") {
        // Allow empty values
        const [parent, child] = field.split(".");
        setFormErrors((prev) => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: "This field is mandatory",
          },
        }));
        updateFormState(field, value);

        return;
      }
      if (/^\d*\.?\d{0,1}$/.test(value)) {
        const [parent, child] = field.split(".");
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue === 0) {
          updateFormState(field, value);
          setFormErrors((prev) => ({
            ...prev,
            [parent]: {
              ...prev[parent],
              [child]: "This field cannot be 0",
            },
          }));
          return;
        }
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
              const [parent, child] = field.split(".");
              setFormErrors((prev) => ({
                ...prev,
                [parent]: {
                  ...prev[parent],
                  [child]: null,
                },
              }));
              updateFormState(field, value);
            } else {
              const [parent, child] = field.split(".");
              setFormErrors((prev) => ({
                ...prev,
                [parent]: {
                  ...prev[parent],
                  [child]: "Value out of range",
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
              const [parent, child] = field.split(".");
              setFormErrors((prev) => ({
                ...prev,
                [parent]: {
                  ...prev[parent],
                  [child]: null,
                },
              }));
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
      } else {
        return;
      }
    }

    // For all other fields or if validation passed
    updateFormState(field, value);

    // Clear error if it exists
    if (formErrors?.[field]) {
      setFormErrors({});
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
    sortField: "budgetAllocated",
    sortOrder: -1,
  });

  // Force re-render when table view mode changes
  const [tableKey, setTableKey] = useState(0);

  // Update the effect to use numeric sort order
  useEffect(() => {
    setTableState((prev) => ({
      ...prev,
      pageIndex: 0,
      sortField: "budgetAllocated",
      sortOrder: -1, // Use 1 for ascending instead of "asc"
    }));

    // Reset publisher search when switching table modes
    setPublisherSearch("");

    // Force table to re-render by changing its key
    setTableKey((prevKey) => prevKey + 1);
  }, [tableViewMode.tableDataMode]);

  // Reset filtered data when mediaPlanData changes
  useEffect(() => {
    if (mediaPlanData?.campaignData?.campaignWiseData) {
      setFilteredCampaignData(null);
    }
  }, [mediaPlanData]);

  // Modify the table columns based on the current view mode
  const getTableColumns = () => {
    if (tableViewMode.tableDataMode === "PUBLISHER") {
      // return tableColumnsPublisher;
      return [
        ...tableColumnsPublisher,
        ...(mediaPlanData?.publisherData?.publisherDataSummary?.expectedHires
          ? [
              {
                field: "expectedHires",
                headerName: (
                  <Typography variant="body1SemiBold" color="text.darker">
                    Expected hires
                  </Typography>
                ),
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
                  textAlign: "right",
                },
                headSXProps: {
                  borderBottom: "1px solid",
                  borderColor: "coolGray.400",
                  textAlign: "right",
                  whiteSpace: "nowrap",
                },
                isSortable: true,
                subHeadSXProps: {
                  textAlign: "right",
                },
                subHeaderType: "custom",
                customSubHeaderComponent: (row) => (
                  <Box>
                    <Typography variant="body1Regular" color="text.darker">
                      {row.expectedHires ?? "NA"}
                    </Typography>
                  </Box>
                ),
              },
              {
                field: "expectedCPH",
                headerName: (
                  <Typography variant="body1SemiBold" color="text.darker">
                    Expected CPH
                  </Typography>
                ),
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
                  textAlign: "right",
                },
                headSXProps: {
                  borderBottom: "1px solid",
                  borderColor: "coolGray.400",
                  textAlign: "right",
                  whiteSpace: "nowrap",
                },
                isSortable: true,
                subHeadSXProps: {
                  textAlign: "right",
                },
                subHeaderType: "custom",
                customSubHeaderComponent: (row) => (
                  <Box>
                    <Typography variant="body1Regular" color="text.darker">
                      {row.expectedCPH ?? "NA"}
                    </Typography>
                  </Box>
                ),
              },
            ]
          : []),
      ];
    } else {
      // return tableColumnsCampaign;
      return [
        ...tableColumnsCampaign,
        ...(mediaPlanData?.publisherData?.publisherDataSummary?.expectedHires
          ? [
              {
                field: "expectedHires",
                headerName: (
                  <Typography variant="body1SemiBold" color="text.darker">
                    Expected hires
                  </Typography>
                ),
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
                  textAlign: "right",
                },
                headSXProps: {
                  borderBottom: "1px solid",
                  borderColor: "coolGray.400",
                  textAlign: "right",
                  whiteSpace: "nowrap",
                },
                subHeadSXProps: {
                  textAlign: "right",
                },
                isSortable: true,
                subHeaderType: "custom",
                customSubHeaderComponent: (row) => (
                  <Box>
                    <Typography variant="body1Regular" color="text.darker">
                      {row.expectedHires ?? "NA"}
                    </Typography>
                  </Box>
                ),
              },
              {
                field: "expectedCPH",
                headerName: (
                  <Typography variant="body1SemiBold" color="text.darker">
                    Expected CPH
                  </Typography>
                ),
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
                  textAlign: "right",
                },
                headSXProps: {
                  borderBottom: "1px solid",
                  borderColor: "coolGray.400",
                  textAlign: "right",
                  whiteSpace: "nowrap",
                },
                subHeadSXProps: {
                  textAlign: "right",
                },
                isSortable: true,
                subHeaderType: "custom",
                customSubHeaderComponent: (row) => (
                  <Box>
                    <Typography variant="body1Regular" color="text.darker">
                      {row.expectedCPH ?? "NA"}
                    </Typography>
                  </Box>
                ),
              },
            ]
          : []),
      ];
    }
  };

  const generateTableRows = (type = "row") => {
    let tableRowsData = [];

    if (
      !tableViewMode.isGraphView &&
      tableViewMode.tableDataMode === "CAMPAIGN"
    ) {
      // Use filtered data if available, otherwise use original data
      tableRowsData =
        filteredCampaignData ||
        mediaPlanData?.campaignData?.campaignWiseData ||
        [];
      const summaryData = mediaPlanData?.campaignData?.campaignDataSummary;
      if (type === "row") {
        let rows = [];
        tableRowsData.forEach((row) => {
          rows.push({
            id: row.campaignId || `row-${Math.random()}`,
            campaignName: row.campaignName,
            budgetAllocated: row?.budgetAllocated
              ? formatCurrencyNoDecimals(row?.budgetAllocated, "USD", "en-US")
              : "N/A",
            expectedCPA: row?.expectedCPA
              ? formatCurrencyNoDecimals(row?.expectedCPA, "USD", "en-US")
              : "N/A",
            expectedApplies: row?.expectedApplies
              ? formatNumber(row?.expectedApplies)
              : "N/A",
            totalJobs: row?.totalJobs ? formatNumber(row?.totalJobs) : "N/A",
            expandedJobs: row?.jobs?.expandedJobs
              ? formatNumber(row?.jobs?.expandedJobs)
              : "N/A",
            originalJobs: row?.jobs?.originalJobs
              ? formatNumber(row?.jobs?.originalJobs)
              : "N/A",
            expectedCPH: row?.expectedCPH
              ? formatCurrencyNoDecimals(row?.expectedCPH, "USD", "en-US")
              : "N/A",
            expectedHires: row?.expectedHires
              ? formatNumber(row?.expectedHires)
              : "N/A",
            _rawBudgetAllocated: row?.budgetAllocated || 0,
            _rawExpectedCPA: row?.expectedCPA || 0,
            _rawExpectedApplies: row?.expectedApplies || 0,
            _rawTotalJobs: row?.totalJobs || 0,
            _rawExpandedJobs: row?.jobs?.expandedJobs || 0,
            _rawOriginalJobs: row?.jobs?.originalJobs || 0,
            _rawExpectedCPH: row?.expectedCPH || 0,
            _rawExpectedHires: row?.expectedHires || 0,
          });
        });

        // Apply sorting if sort field is set
        if (tableState.sortField && tableState.sortOrder) {
          rows.sort((a, b) => {
            const field = tableState.sortField;
            const order = tableState.sortOrder;

            // Use raw numeric values for sorting where applicable
            if (field === "budgetAllocated") {
              return (a._rawBudgetAllocated - b._rawBudgetAllocated) * order;
            } else if (field === "expectedCPA") {
              return (a._rawExpectedCPA - b._rawExpectedCPA) * order;
            } else if (field === "expectedApplies") {
              return (a._rawExpectedApplies - b._rawExpectedApplies) * order;
            } else if (field === "totalJobs") {
              return (a._rawTotalJobs - b._rawTotalJobs) * order;
            } else if (field === "expandedJobs") {
              return (a._rawExpandedJobs - b._rawExpandedJobs) * order;
            } else if (field === "originalJobs") {
              return (a._rawOriginalJobs - b._rawOriginalJobs) * order;
            } else if (field === "expectedCPH") {
              return (a._rawExpectedCPH - b._rawExpectedCPH) * order;
            } else if (field === "expectedHires") {
              return (a._rawExpectedHires - b._rawExpectedHires) * order;
            } else if (field === "campaignName") {
              // String comparison for text fields
              return a.campaignName.localeCompare(b.campaignName) * order;
            }

            return 0;
          });
        }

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
        // Calculate summary from filtered data if filtering is applied
        if (filteredCampaignData && filteredCampaignData.length > 0) {
          const filteredSummary = filteredCampaignData.reduce(
            (acc, row) => {
              acc.budgetAllocated += row.budgetAllocated || 0;
              acc.expectedApplies += row.expectedApplies || 0;
              acc.totalJobs += row.totalJobs || 0;
              acc.originalJobs += row.jobs?.originalJobs || 0;
              acc.expandedJobs += row.jobs?.expandedJobs || 0;
              acc.expectedHires += row.expectedHires || 0;
              return acc;
            },
            {
              budgetAllocated: 0,
              expectedApplies: 0,
              totalJobs: 0,
              originalJobs: 0,
              expandedJobs: 0,
              expectedHires: 0,
            }
          );

          // Calculate weighted average for CPA and CPH
          const totalApplies = filteredSummary.expectedApplies;
          const totalHires = filteredSummary.expectedHires;
          const totalBudget = filteredSummary.budgetAllocated;

          const avgCPA = totalApplies > 0 ? totalBudget / totalApplies : 0;
          const avgCPH = totalHires > 0 ? totalBudget / totalHires : 0;

          return {
            campaignName: "Total",
            budgetAllocated: formatCurrencyNoDecimals(
              filteredSummary.budgetAllocated,
              "USD",
              "en-US"
            ),
            expectedCPA: formatCurrencyNoDecimals(avgCPA, "USD", "en-US"),
            expectedApplies: formatNumber(filteredSummary.expectedApplies),
            totalJobs: formatNumber(filteredSummary.totalJobs),
            originalJobs: formatNumber(filteredSummary.originalJobs),
            expandedJobs: formatNumber(filteredSummary.expandedJobs),
            expectedHires: formatNumber(filteredSummary.expectedHires),
            expectedCPH: formatCurrencyNoDecimals(avgCPH, "USD", "en-US"),
          };
        }

        // Use original summary data if no filtering is applied
        if (!summaryData) return null;
        if (!summaryData || tableRowsData.length === 0) return null;

        return {
          campaignName: "Total",
          budgetAllocated: summaryData?.budgetAllocated
            ? formatCurrencyNoDecimals(
                summaryData?.budgetAllocated,
                "USD",
                "en-US"
              )
            : "N/A",
          expectedCPA: summaryData?.expectedCPA
            ? formatCurrencyNoDecimals(summaryData?.expectedCPA, "USD", "en-US")
            : "N/A",
          expectedApplies: summaryData?.expectedApplies
            ? formatNumber(summaryData?.expectedApplies)
            : "N/A",
          totalJobs: summaryData?.totalJobs
            ? formatNumber(summaryData?.totalJobs)
            : "N/A",
          originalJobs: summaryData?.jobs?.originalJobs
            ? formatNumber(summaryData?.jobs?.originalJobs)
            : "N/A",
          expandedJobs: summaryData?.jobs?.expandedJobs
            ? formatNumber(summaryData?.jobs?.expandedJobs)
            : "N/A",
          expectedHires: summaryData?.expectedHires
            ? formatNumber(summaryData?.expectedHires)
            : "N/A",
          expectedCPH: summaryData?.expectedCPH
            ? formatCurrencyNoDecimals(summaryData?.expectedCPH, "USD", "en-US")
            : "N/A",
        };
      }
    } else if (
      !tableViewMode.isGraphView &&
      tableViewMode.tableDataMode === "PUBLISHER"
    ) {
      tableRowsData = mediaPlanData?.publisherData?.publisherWise || [];

      // Filter publisher data based on search string
      if (publisherSearch.trim() !== "") {
        tableRowsData = tableRowsData.filter((publisher) =>
          publisher.publisherName
            ?.toLowerCase()
            .includes(publisherSearch.toLowerCase())
        );
      }

      const summaryData = mediaPlanData?.publisherData?.publisherDataSummary;
      if (type === "row") {
        let rows = [];
        tableRowsData.forEach((row) => {
          rows.push({
            id: row.publisherId || `row-${Math.random()}`,
            publisherName: row.publisherName,
            pqs: row?.pqs ? formatNumber(row?.pqs) : "N/A",
            budgetAllocated: row?.budgetAllocated
              ? formatCurrencyNoDecimals(row?.budgetAllocated, "USD", "en-US")
              : "N/A",
            expectedCPA: row?.expectedCPA
              ? formatCurrencyNoDecimals(row?.expectedCPA, "USD", "en-US")
              : "N/A",
            expectedApplies: row?.expectedApplies
              ? formatNumber(row?.expectedApplies)
              : "N/A",
            expectedCPH: row?.expectedCPH
              ? formatCurrencyNoDecimals(row?.expectedCPH, "USD", "en-US")
              : "N/A",
            expectedHires: row?.expectedHires
              ? formatNumber(row?.expectedHires)
              : "N/A",
            _rawPqs: row?.pqs || 0,
            _rawBudgetAllocated: row?.budgetAllocated || 0,
            _rawExpectedCPA: row?.expectedCPA || 0,
            _rawExpectedApplies: row?.expectedApplies || 0,
            _rawExpectedCPH: row?.expectedCPH || 0,
            _rawExpectedHires: row?.expectedHires || 0,
          });
        });

        // Apply sorting if sort field is set
        if (tableState.sortField && tableState.sortOrder) {
          rows.sort((a, b) => {
            const field = tableState.sortField;
            const order = tableState.sortOrder;

            // Use raw numeric values for sorting where applicable
            if (field === "pqs") {
              return (a._rawPqs - b._rawPqs) * order;
            } else if (field === "budgetAllocated") {
              return (a._rawBudgetAllocated - b._rawBudgetAllocated) * order;
            } else if (field === "expectedCPA") {
              return (a._rawExpectedCPA - b._rawExpectedCPA) * order;
            } else if (field === "expectedApplies") {
              return (a._rawExpectedApplies - b._rawExpectedApplies) * order;
            } else if (field === "expectedCPH") {
              return (a._rawExpectedCPH - b._rawExpectedCPH) * order;
            } else if (field === "expectedHires") {
              return (a._rawExpectedHires - b._rawExpectedHires) * order;
            } else if (field === "publisherName") {
              // String comparison for text fields
              return a.publisherName.localeCompare(b.publisherName) * order;
            }

            return 0;
          });
        }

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
        // Calculate summary from filtered data if search is applied
        if (publisherSearch.trim() !== "" && tableRowsData.length > 0) {
          const filteredSummary = tableRowsData.reduce(
            (acc, row) => {
              acc.pqs += row.pqs || 0;
              acc.budgetAllocated += row.budgetAllocated || 0;
              acc.expectedApplies += row.expectedApplies || 0;
              acc.expectedHires += row.expectedHires || 0;
              return acc;
            },
            {
              pqs: 0,
              budgetAllocated: 0,
              expectedApplies: 0,
              expectedHires: 0,
            }
          );

          // Calculate weighted average for CPA and CPH
          const totalApplies = filteredSummary.expectedApplies;
          const totalHires = filteredSummary.expectedHires;
          const totalBudget = filteredSummary.budgetAllocated;

          const avgCPA = totalApplies > 0 ? totalBudget / totalApplies : 0;
          const avgCPH = totalHires > 0 ? totalBudget / totalHires : 0;

          return {
            publisherName: "Total",
            pqs: formatNumber(filteredSummary.pqs),
            budgetAllocated: formatCurrencyNoDecimals(
              filteredSummary.budgetAllocated,
              "USD",
              "en-US"
            ),
            expectedCPA: formatCurrencyNoDecimals(avgCPA, "USD", "en-US"),
            expectedApplies: formatNumber(filteredSummary.expectedApplies),
            expectedCPH: formatCurrencyNoDecimals(avgCPH, "USD", "en-US"),
            expectedHires: formatNumber(filteredSummary.expectedHires),
          };
        }

        // Use original summary data if no search is applied
        if (!summaryData || tableRowsData.length === 0) return null;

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

  const handleGenerateMediaPlan = () => {
    // Check if ATH% is required and provided
    let errors = {};

    if (
      !formState.ctaPercentage ||
      formState.ctaPercentage === "" ||
      parseFloat(formState.ctaPercentage) === 0
    ) {
      errors.ctaPercentage = "This field is Mandatory";
    }
    // Check if ATH% is provided when required
    if (
      requiresATH() &&
      (!formState.athPercentage ||
        formState.athPercentage === "" ||
        parseFloat(formState.athPercentage) === 0)
    ) {
      errors.athPercentage = "This field is Mandatory";
    }
    // Check if primary goal type is provided
    if (formState.perfomanceGoalsinput.primaryGoalType) {
      if (
        formState.perfomanceGoalsinput.primaryGoalValue === "" ||
        formState.perfomanceGoalsinput.primaryGoalValue === null ||
        parseFloat(formState.perfomanceGoalsinput.primaryGoalValue) === 0
      ) {
        errors = {
          ...errors,
          perfomanceGoalsinput: {
            ...errors.perfomanceGoalsinput,
            primaryGoalValue: "This field is Mandatory",
          },
        };
      }
    }

    // If there are validation errors, set them and return
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    if (
      formState?.perfomanceGoalsinput?.primaryGoalType === "BUDGET" &&
      Number(formState?.perfomanceGoalsinput?.primaryGoalValue) < 500
    ) {
      setFormErrors({
        ...formErrors,
        perfomanceGoalsinput: {
          ...formErrors.perfomanceGoalsinput,
          primaryGoalValue: "Value out of range",
        },
      });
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
          Number(formState?.perfomanceGoalsinput?.primaryGoalValue) || null,
        secondaryGoalType: formState?.perfomanceGoalsinput?.secondaryGoalValue
          ? formState?.perfomanceGoalsinput?.secondaryGoalType
          : null,
        secondaryGoalValue:
          Number(formState?.perfomanceGoalsinput?.secondaryGoalValue) || null,
      },
      conversionInput: {
        ctaPercentage: Number(formState?.ctaPercentage) || null,
        athPercentage: Number(formState?.athPercentage) || null,
      },
      tradingStrategy: formState?.tradingStrategy[0]?.value || "Balanced",
      additionalSettings: {
        easyApply: formState?.easyApply || false,
        mojoApply: formState?.mojoApply || false,
        titleExpansions: formState?.titleExpansion || false,
        locationExpansions: formState?.locationExpansion || false,
      },
      campaignDuration: formState?.campaignDuration[0]?.value || "MONTHLY",
    };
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
        setTableViewMode({
          tableDataMode: "CAMPAIGN",
          isGraphView: false,
        });
        setMediaPlanData(apiResponse);
        setOverallNumbers(apiResponse.publisherData.publisherDataSummary);
        setFormState({
          ...formState,
          ctaPercentage:
            apiResponse?.generateReportInput?.conversionInput?.ctaPercentage?.toFixed(
              2
            ),
          athPercentage: apiResponse?.generateReportInput?.conversionInput
            ?.athPercentage
            ? apiResponse?.generateReportInput?.conversionInput?.athPercentage.toFixed(
                2
              )
            : null,
          perfomanceGoalsinput: {
            primaryGoalType:
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType,
            primaryGoalValue:
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType === "BUDGET" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType === "APPLIES_GOAL" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType === "HIRES"
                ? apiResponse?.generateReportInput?.performanceInput?.primaryGoalValue?.toFixed(
                    0
                  )
                : apiResponse?.generateReportInput?.performanceInput?.primaryGoalValue?.toFixed(
                    2
                  ),
            secondaryGoalType:
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType,
            secondaryGoalValue:
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType === "BUDGET" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType === "APPLIES_GOAL" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType === "HIRES"
                ? apiResponse?.generateReportInput?.performanceInput?.secondaryGoalValue?.toFixed(
                    0
                  )
                : apiResponse?.generateReportInput?.performanceInput?.secondaryGoalValue?.toFixed(
                    2
                  ),
          },
          tradingStrategy: [
            {
              display: apiResponse?.generateReportInput?.tradingStrategy,
              value: apiResponse?.generateReportInput?.tradingStrategy,
            },
          ],
          campaignDuration: mapDurationValueToOption(
            apiResponse?.generateReportInput?.campaignDuration || "MONTHLY"
          ),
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

        setFormErrors({});
        // Update form state with the returned data if needed
        // This is similar to what you do in getMediaPlanForCustomerId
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
        campaignDuration: mapDurationValueToOption("MONTHLY"),
        mojoApply: false,
        easyApply: false,
        titleExpansion: false,
        locationExpansion: false,
        defaultCtaPercentage: "",
      });
      setFormErrors({});
      setMediaPlanData(null);
      setOverallNumbers(null);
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
          px: 3,
          py: 2.25,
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
        setMediaPlanData(apiResponse);
        setFormState({
          ...formState,
          ctaPercentage:
            apiResponse?.generateReportInput?.conversionInput?.ctaPercentage?.toFixed(
              2
            ),
          athPercentage: apiResponse?.generateReportInput?.conversionInput
            ?.athPercentage
            ? apiResponse?.generateReportInput?.conversionInput?.athPercentage.toFixed(
                2
              )
            : null,
          perfomanceGoalsinput: {
            primaryGoalType:
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType,
            primaryGoalValue:
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType === "BUDGET" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType === "APPLIES_GOAL" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.primaryGoalType === "HIRES"
                ? apiResponse?.generateReportInput?.performanceInput?.primaryGoalValue?.toFixed(
                    0
                  )
                : apiResponse?.generateReportInput?.performanceInput?.primaryGoalValue?.toFixed(
                    2
                  ),
            secondaryGoalType:
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType,
            secondaryGoalValue:
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType === "BUDGET" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType === "APPLIES_GOAL" ||
              apiResponse?.generateReportInput?.performanceInput
                ?.secondaryGoalType === "HIRES"
                ? apiResponse?.generateReportInput?.performanceInput?.secondaryGoalValue?.toFixed(
                    0
                  )
                : apiResponse?.generateReportInput?.performanceInput?.secondaryGoalValue?.toFixed(
                    2
                  ),
          },
          tradingStrategy: [
            {
              display: apiResponse?.generateReportInput?.tradingStrategy,
              value: apiResponse?.generateReportInput?.tradingStrategy,
            },
          ],
          campaignDuration: mapDurationValueToOption(
            apiResponse?.generateReportInput?.campaignDuration || "MONTHLY"
          ),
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
          defaultCtaPercentage:
            apiResponse?.generateReportInput?.conversionInput
              ?.defaultCtaPercentage,
        });
        setTableViewMode({
          tableDataMode: "CAMPAIGN",
          isGraphView: false,
        });
        setFormErrors({});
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
        campaignDuration: mapDurationValueToOption("MONTHLY"),
        mojoApply: false,
        easyApply: false,
        titleExpansion: false,
        locationExpansion: false,
        defaultCtaPercentage: "",
      });
      setFormErrors({});
      setOverallNumbers(null);
      setMediaPlanData(null);
    } finally {
      setIsMediaPlanLoading(false);
    }
  };
  const getClientDetails = async (clientId) => {
    try {
      const response = await mediaPlannerClient.get(
        `/client?clientId=${clientId}`
      );
      if (response.status === 200 && response?.data) {
        setClientDetails({
          customerName: response.data?.customerName,
          defaultCtaPercentage: response.data?.defaultCtaPercentage,
        });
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
    if (customerId) {
      getMediaPlanForCustomerId();
      getClientDetails(customerId);
    }
  }, [customerId]);
  useEffect(() => {
    setFormState({
      ...formState,
      ctaPercentage: "",
      athPercentage: "",
      perfomanceGoalsinput: {},
      tradingStrategy: [{ display: "Balanced", value: "Balanced" }],
      campaignDuration: mapDurationValueToOption("MONTHLY"),
      mojoApply: false,
      easyApply: false,
      titleExpansion: false,
      locationExpansion: false,
    });
    setFormErrors({});
    setOverallNumbers(null);
    setMediaPlanData(null);
  }, [isSMPDataLoading]);

  // Add a sort handler function
  const handleSort = (args) => {
    setTableState((prev) => ({
      ...prev,
      sortField: args.sortField,
      sortOrder: args.sortOrder,
    }));

    // Force table to re-render
    setTableKey((prevKey) => prevKey + 1);
  };

  return mediaAnimationLoading ? (
    <MediaPlanAnimation currentStep={currentAnimationStep} />
  ) : (
    <>
      {snackBarstate.open && (
        <Snackbar
          open={snackBarstate.open}
          autoHideDuration={3000}
          onClose={() => setSnackBarState({ open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          sx={{
            width: "256px",
            transform: `translateX(calc((100vw - 256px - 5rem)/2 ))`,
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
            setFormErrors={setFormErrors}
            setMediaPlanData={setMediaPlanData}
            defaultCtaPercentage={clientDetails?.defaultCtaPercentage}
            campaignDurationOptions={CAMPAIGN_DURATION_OPTIONS}
          />
        )}

        {/* Conversion metrics and Performance goals */}
        {mediaPlanData && !isMediaPlanLoading ? (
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
                gap: overallNumbers?.expectedCPH ? 6 : 10,
                overflowX: "auto",
                width: "100%",
              }}
            >
              {/* spends// */}
              {overallNumbers?.budgetAllocated ? (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 1,
                    }}
                  >
                    <AccountBalanceWalletOutlinedIcon color="#3D4759" />
                    <Typography
                      variant="body1Regular"
                      color="text.main"
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      Spend
                    </Typography>
                    <Typography variant="subtitle1Semibold" color="text.darker">
                      {formatCurrencyNoDecimals(
                        overallNumbers?.budgetAllocated,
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
                </>
              ) : null}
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
              {/* // Expected CPC */}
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
                  {formatCurrency(
                    overallNumbers?.expectedCPC ?? 0,
                    "USD",
                    "en-US"
                  )}
                </Typography>
              </Box>

              {/* Expected applies */}
              {overallNumbers?.expectedApplies ? (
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
                </>
              ) : null}

              {/* Expected CPA */}
              {overallNumbers?.expectedCPA ? (
                <>
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ height: "48px", alignSelf: "center" }}
                  />{" "}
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
                </>
              ) : null}
              {overallNumbers?.expectedHires ? (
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
              ) : null}

              {/* Expected CPA */}

              {overallNumbers?.expectedCPH ? (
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
              ) : null}
            </Box>
          </Box>
        ) : null}
        {!mediaPlanData && !isMediaPlanLoading ? (
          <Box
            sx={{
              py: "88.5px",
              px: "283.5px",
              backgroundColor: "white",
              borderRadius: "12px",
              border: "1px solid",
              borderColor: "border.light",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2.5,
              mt: 3,
            }}
          >
            <EmptyTableSVG />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography variant="body1Medium" color="text.main">
                Add performance goals to generate
              </Typography>
              <Typography variant="body1Medium" color="text.main">
                your media plan.
              </Typography>
            </Box>
          </Box>
        ) : null}
        {mediaPlanData || isMediaPlanLoading ? (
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
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    tableViewMode.tableDataMode === "CAMPAIGN" ||
                    (tableViewMode.tableDataMode === "PUBLISHER" &&
                      !tableViewMode.isGraphView)
                      ? "space-between"
                      : "flex-end",
                  width: "100%",
                  gap: 2,
                }}
              >
                {tableViewMode.tableDataMode === "CAMPAIGN" && (
                  <Filter
                    mediaPlanData={mediaPlanData}
                    setFilteredData={setFilteredCampaignData}
                  />
                )}
                {tableViewMode.tableDataMode === "PUBLISHER" &&
                  !tableViewMode.isGraphView && (
                    <IrisTextField
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon />
                          </InputAdornment>
                        ),
                      }}
                      placeholder="Search publisher"
                      value={publisherSearch}
                      onChange={(e) => setPublisherSearch(e.target.value)}
                      sx={{
                        width: "304px",
                        "& .MuiInputBase-root": {
                          paddingLeft: "12px",
                          backgroundColor: "white",
                        },
                        "& .MuiInputBase-input": {
                          paddingLeft: "0px",
                        },
                      }}
                      mergeHelperTextElement={false}
                    />
                  )}
                <DownloadReport
                  selectedSMPCustomerID={customerId}
                  setSnackBarState={setSnackBarState}
                  customerName={clientDetails?.customerName}
                />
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
                sortField={tableState.sortField}
                sortOrder={tableState.sortOrder}
                onSort={handleSort}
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
        ) : null}
      </Box>
    </>
  );
};

export default MediaPlanSMP;
