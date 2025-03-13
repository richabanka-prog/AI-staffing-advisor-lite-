import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { mediaPlannerClient } from "../../../helpers/axiosClient";
import {
  Box,
  Typography,
  Divider,
  Skeleton,
  Button,
  InputAdornment,
} from "@mui/material";
import { IrisSelect, IrisTextField, IrisTable } from "@joveo/react-iris";
import HiringDifficulty from "../components/HiringDifficulty";
import CompetitorBarGraph from "../components/CompetitorBarGraph";
import EthnicDiversity from "../components/EthnicDiversity";
import GenderDiversity from "../components/GenderDiversity";
import WidgetLoader from "../components/WidgetLoader";
import InsightsIcon from "@mui/icons-material/Insights";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PaymentsIcon from "@mui/icons-material/Payments";
import AdsClickIcon from "@mui/icons-material/AdsClick";
const MediaPlanSMP = () => {
  const { isSMPDataLoading } = useGlobalDataStore(
    useShallow((state) => ({
      isSMPDataLoading: state.isSMPDataLoading,
    }))
  );
  const [viewMode, setViewMode] = useState("CAMPAIGN");
  const [formState, setFormState] = useState({
    ctaPercentage: "7.9",
    athPercentage: "7",
    budget: "100,000",
    applies: "1000",
    tradingStrategy: "Balanced",
    campaignDuration: "30 days",
    mojoApply: true,
    easyApply: false,
    titleExpansion: false,
    locationExpansion: false,
  });

  const [tableData, setTableData] = useState([
    {
      id: 1,
      campaignName: "Total",
      budgetAllocated: "$16,500",
      expectedCPA: "$10",
      expectedApplies: "100",
      totalJobs: "70,000",
      originalJobs: "32,521",
      expandedJobs: "56,091",
    },
    {
      id: 2,
      campaignName: "Cab driver in New York City",
      budgetAllocated: "$16,500",
      expectedCPA: "$10",
      expectedApplies: "100",
      totalJobs: "70,000",
      originalJobs: "10,678",
      expandedJobs: "16,095",
    },
    {
      id: 3,
      campaignName: "Truck driver in New York City",
      budgetAllocated: "$16,500",
      expectedCPA: "$10",
      expectedApplies: "100",
      totalJobs: "70,000",
      originalJobs: "10,678",
      expandedJobs: "16,095",
    },
    {
      id: 4,
      campaignName: "Cab driver in Boston",
      budgetAllocated: "$16,500",
      expectedCPA: "$10",
      expectedApplies: "100",
      totalJobs: "70,000",
      originalJobs: "10,678",
      expandedJobs: "16,095",
    },
    {
      id: 5,
      campaignName: "Monster PPC",
      budgetAllocated: "$16,500",
      expectedCPA: "$10",
      expectedApplies: "100",
      totalJobs: "70,000",
      originalJobs: "10,678",
      expandedJobs: "16,095",
    },
  ]);

  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [showMoreSettings, setShowMoreSettings] = useState(false);

  const StyledIrisTextField = (props) => {
    return (
      <IrisTextField
        {...props}
        sx={{
         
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
          ...props.sx,
        }}
        mergeHelperTextElement={false}
      />
    );
  };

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

  const tableColumns = [
    {
      field: "campaignName",
      headerName: "Campaign name",
      type: "string",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
        borderRadius: "8px 0 0 0",
      },
    },
    {
      field: "budgetAllocated",
      headerName: "Budget allocated",
      type: "string",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
      },
    },
    {
      field: "expectedCPA",
      headerName: "Expected CPA",
      type: "string",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
      },
    },
    {
      field: "expectedApplies",
      headerName: "Expected applies",
      type: "string",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
      },
    },
    {
      field: "totalJobs",
      headerName: "Total jobs",
      type: "string",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
      },
    },
    {
      field: "originalJobs",
      headerName: "Original Jobs",
      type: "custom",
      emptyCellText: "N/A",
      bodySXProps: {
        whiteSpace: "nowrap",
        borderColor: "coolGray.400",
        padding: "16px",
      },
      headSXProps: {
        borderBottom: "1px solid",
        borderColor: "coolGray.400",
        padding: "16px",
        borderRadius: "0 8px 0 0",
      },
      customComponent: (row) => (
        <Box>
          <Typography variant="body1Medium" color="text.dark">
            {row.originalJobs}
          </Typography>
          <Typography variant="body2Regular" color="text.light">
            {row.expandedJobs}
          </Typography>
        </Box>
      ),
    },
  ];

  return isSMPDataLoading ? (
    <div>Loading</div>
  ) : (
    <Box
      className="MarketInsightsWrapper"
      sx={{
        py: 3,
        px: 6,
        height: "100vh",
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

      {/* Configure your media plan section */}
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
            Choose a performance goal to see real-time adjustments to your media
            plan.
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
            <StyledIrisTextField
              className="CTA%_BOX"
              placeholder="CTA%"
              fieldLabel="CTA%"
              value={formState.ctaPercentage}
              onChange={(e) =>
                setFormState((prevState) => ({
                  ...prevState,
                  ctaPercentage: e.target.value,
                }))
              }
            />
            <StyledDivider />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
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
              <StyledIrisTextField
                className="ATH%_BOX"
                placeholder="Enter ATH%"
                value={formState.athPercentage}
                // fieldLabel="ATH%"
                onChange={(e) =>
                  setFormState((prevState) => ({
                    ...prevState,
                    athPercentage: e.target.value,
                  }))
                }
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
            <StyledIrisTextField
              fieldLabel="Budget"
              placeholder="Enter Budget"
              value={formState.budget}
              onChange={(e) =>
                setFormState((prevState) => ({
                  ...prevState,
                  budget: e.target.value,
                }))
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">$</InputAdornment>
                ),
              }}
              sx={{ width: "150px" }}
            />

            <StyledDivider />
            <StyledIrisTextField
              fieldLabel="Applies"
              placeholder="Enter Applies"
              value={formState.applies}
              onChange={(e) =>
                setFormState((prevState) => ({
                  ...prevState,
                  applies: e.target.value,
                }))
              }
              sx={{ width: "100px" }}
            />

            <Button
              variant="text"
              size="small"
              sx={{ color: "primary.main" }}
              startIcon={<Typography variant="body2Medium">+</Typography>}
            >
              Add goal
            </Button>
          </Box>
        </Box>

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
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Typography variant="body2Medium" color="text.main">
                Trading strategy
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <IrisSelect
                  options={[
                    { display: "Balanced", value: "Balanced" },
                    { display: "Aggressive", value: "Aggressive" },
                    { display: "Conservative", value: "Conservative" },
                  ]}
                  selectedValues={[
                    {
                      display: formState.tradingStrategy,
                      value: formState.tradingStrategy,
                    },
                  ]}
                  onSelect={(opt) =>
                    setFormState((prevState) => ({
                      ...prevState,
                      tradingStrategy: opt[0].value,
                    }))
                  }
                  width={"180px"}
                  placeholder="Select strategy"
                  mergeHelperTextElement={false}
                  sx={{ backgroundColor: "#ffffff" }}
                />

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <StyledDivider />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2Medium" color="text.main">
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
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2Medium" color="text.main">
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
              {!showMoreSettings ? <ExpandMoreIcon /> : <ChevronRightIcon />}
            </Button>
            {showMoreSettings && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography variant="body2Medium" color="text.main">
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
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    <IrisSelect
                      options={[
                        { display: "30 days", value: "30 days" },
                        { display: "60 days", value: "60 days" },
                        { display: "90 days", value: "90 days" },
                      ]}
                      selectedValues={[
                        {
                          display: formState.campaignDuration,
                          value: formState.campaignDuration,
                        },
                      ]}
                      onSelect={(opt) =>
                        setFormState((prevState) => ({
                          ...prevState,
                          campaignDuration: opt[0].value,
                        }))
                      }
                      width={"180px"}
                      placeholder="Select duration"
                      mergeHelperTextElement={false}
                      sx={{ backgroundColor: "#ffffff" }}
                    />
                  </Box>
                  <StyledDivider />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2Medium" color="text.main">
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
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2Medium" color="text.main">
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
            sx={{ display: "flex", justifyContent: "flex-end", gap: 2, p: 2 }}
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
            >
              Generate
            </Button>
          </Box>
        </Box>
      </Box>
      {/* Conversion metrics and Performance goals */}

      {/* Overall numbers */}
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
              45,123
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
              10,400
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
              20.5$
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Media plan table */}
      <Box
        sx={{
          py:2.5,
          px:3,
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid",
          borderColor: "border.light",
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
        }}
      >
        <Box className="mediaPlanTableHeader" sx={{display: "flex", justifyContent: "space-between"}}>
          <Typography variant="subtitle2SemiBold" color="text.darker">
            Media plan
          </Typography>
          <Box
            sx={{
              display: "flex",
              border: "1px solid",
              borderColor: "border.light",
            }}
          >
            <Button
              variant="text"
              sx={{
                // color: viewMode === "CAMPAIGN" ? "text.dark" : "text.main",
                borderRight: "1px solid",
                borderColor: "border.light",
                borderRadius: 0,
                px: 2,
                backgroundColor: viewMode === "CAMPAIGN" ? "background.light" : "white",
              }}
              onClick={() => setViewMode("CAMPAIGN")}
            >
              <Typography variant={viewMode === "CAMPAIGN" ? "body1SemiBold" : "body1Medium"} color={viewMode === "CAMPAIGN" ? "text.dark" : "text.main"}>
                Campaign
              </Typography>
            </Button>
            <Button
              variant="text"
              sx={{
                color: viewMode === "PUBLISHER" ? "text.dark" : "text.main",
                px: 2,
                backgroundColor: viewMode === "PUBLISHER" ? "background.light" : "white",
              }}
              onClick={() => setViewMode("PUBLISHER")}
            >
              <Typography variant={viewMode === "PUBLISHER" ? "body1SemiBold" : "body1Medium"} color={viewMode === "PUBLISHER" ? "text.dark" : "text.main"}>
                Publisher
              </Typography>
            </Button>
          </Box>
        </Box>

        <IrisTable
          className="mediaPlanTable"
          multiSelect={false}
          columns={tableColumns}
          rows={tableData}
          isTableLoading={false}
          totalRecords={tableData.length}
          isPagination={true}
          pageIndex={currentPage}
          pageSize={pageSize}
          pageSizeOptions={[5, 10, 25]}
          onPageChange={(newPage) => {
            setCurrentPage(newPage);
          }}
          onPageSizeChange={(newPageSize) => {
            setPageSize(newPageSize);
            setCurrentPage(0);
          }}
          noResultComponent={
            <Typography variant="subtitle2Medium" color="coolGray.700">
              No data available
            </Typography>
          }
          tableStyle={{
            tableBox: {
              border: "none",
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
  );
};

export default MediaPlanSMP;
