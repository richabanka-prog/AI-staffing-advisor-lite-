import { useState } from "react";
import { IrisTextField, IrisSelect, IrisTooltip } from "@joveo/react-iris";
import {
  Box,
  Button,
  Collapse,
  Divider,
  InputAdornment,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ErrorIcon from "@mui/icons-material/Error";
import AIicon from "./AIicon";
import { CAMPAIGN_DURATION_OPTIONS } from "../pages/MediaPlan";

// Helper function to map backend enum value to IrisSelect option array
const mapDurationValueToOption = (value) => {
  const option = CAMPAIGN_DURATION_OPTIONS.find((opt) => opt.value === value);
  return option ? [option] : [CAMPAIGN_DURATION_OPTIONS[1]]; // Default to MONTHLY if not found
};

const StyledDivider = (props) => {
  return (
    <Divider
      {...props}
      orientation="vertical"
      flexItem
      sx={{ ...props.sx, height: "40px" }}
    />
  );
};

const ConfigureMediaPlan = (props) => {
  const {
    formState,
    setFormState,
    handleGenerateMediaPlan,
    handleInputChange,
    formErrors,
    PerfomanceGoalMap,
    setFormErrors,
    setMediaPlanData,
    defaultCtaPercentage,
    campaignDurationOptions,
  } = props;
  const [anchorEl, setAnchorEl] = useState(null);
  const [hoveredField, setHoveredField] = useState(null);
  const [showMoreSettings, setShowMoreSettings] = useState(false);

  const openGoalMenu = Boolean(anchorEl);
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

  const getAvailableGoals = () => {
    const primaryGoalType = formState?.perfomanceGoalsinput?.primaryGoalType;
    const secondaryGoalType =
      formState?.perfomanceGoalsinput?.secondaryGoalType;

    // If both primary and secondary goals are set, no more goals can be added
    if (primaryGoalType && secondaryGoalType) {
      return [];
    }

    // If no primary goal is set, all goals are available
    if (!primaryGoalType) {
      return PerfomanceGoalMap;
    }

    // Filter available goals based on the primary goal type
    switch (primaryGoalType) {
      case "BUDGET":
        // All goals are available except the primary goal itself
        return PerfomanceGoalMap.filter(
          (goal) => goal.value !== primaryGoalType
        );
      case "CPA_GOAL":
        // Only Budget and Applies are allowed as secondary
        return PerfomanceGoalMap.filter(
          (goal) =>
            ["BUDGET", "APPLIES_GOAL"].includes(goal.value) &&
            goal.value !== primaryGoalType
        );
      case "APPLIES_GOAL":
        // Only Budget and CPA Goal are allowed as secondary
        return PerfomanceGoalMap.filter(
          (goal) =>
            ["BUDGET", "CPA_GOAL"].includes(goal.value) &&
            goal.value !== primaryGoalType
        );
      case "CPH_GOAL":
        // Only Budget and Hires are allowed as secondary
        return PerfomanceGoalMap.filter(
          (goal) =>
            ["BUDGET", "HIRES"].includes(goal.value) &&
            goal.value !== primaryGoalType
        );
      case "HIRES":
        // Only Budget and CPH Goal are allowed as secondary
        return PerfomanceGoalMap.filter(
          (goal) =>
            ["BUDGET", "CPH_GOAL"].includes(goal.value) &&
            goal.value !== primaryGoalType
        );
      default:
        return [];
    }
  };

  const handleAddGoal = (goalType) => {
    // Create a copy of the current performance goals
    const updatedGoals = JSON.parse(
      JSON.stringify(formState?.perfomanceGoalsinput || {})
    );

    // If there's no primary goal yet, add it as primary
    if (!updatedGoals.primaryGoalType) {
      updatedGoals.primaryGoalType = goalType;
      updatedGoals.primaryGoalValue = "";
    }
    // If there's already a primary goal but no secondary goal, add it as secondary
    else if (!updatedGoals.secondaryGoalType) {
      updatedGoals.secondaryGoalType = goalType;
      updatedGoals.secondaryGoalValue = "";
    }

    setFormState({
      ...formState,
      perfomanceGoalsinput: updatedGoals,
    });

    setAnchorEl(null); // Close the menu
  };

  const handleDeleteGoal = (goalType) => {
    // Create a copy of the current performance goals
    const updatedGoals = JSON.parse(
      JSON.stringify(formState?.perfomanceGoalsinput)
    );

    if (goalType === "perfomanceGoalsinput.primaryGoalValue") {
      setFormErrors((prev) => ({
        ...prev,
        perfomanceGoalsinput: {
          ...prev["perfomanceGoalsinput"],
          primaryGoalValue: null,
        },
      }));
      // If deleting primary goal, replace it with secondary goal if it exists
      if (updatedGoals.secondaryGoalType) {
        updatedGoals.primaryGoalType = updatedGoals.secondaryGoalType;
        updatedGoals.primaryGoalValue = updatedGoals.secondaryGoalValue;
        // Clear secondary goal
        updatedGoals.secondaryGoalType = null;
        updatedGoals.secondaryGoalValue = "";
      } else {
        // If no secondary goal, just clear the primary goal value
        updatedGoals.primaryGoalValue = "";
        updatedGoals.primaryGoalType = null;
      }
    } else if (goalType === "perfomanceGoalsinput.secondaryGoalValue") {
      // If deleting secondary goal, just clear it
      updatedGoals.secondaryGoalType = null;
      updatedGoals.secondaryGoalValue = "";
    }

    setFormState({
      ...formState,
      perfomanceGoalsinput: updatedGoals,
    });
  };
  const handleClearAll = () => {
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
    });
    setMediaPlanData(null);
  };

  return (
    <Box>
      <Box className="ConfigureMediaPlanContainer">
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
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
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
              // flex: "40%",
              width: "440px",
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
            sx={{ px: 3, py: 1 }}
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
            width: "100%",
          }}
        >
          <Box
            sx={{
              px: 3,
              py: 1,
              borderRight: "1px solid",
              borderColor: "border.light",
              display: "flex",
              flexDirection: "row",
              alignItems: "baseline",
              gap: 2,
              padding: 3,
              width: "440px",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="body2Medium" color="text.dark">
                  CTA%
                </Typography>
                <Typography
                  variant="body2Regular"
                  color="primary.main"
                  sx={{ cursor: "pointer" }}
                  onClick={() => {
                    setFormState((prevState) => ({
                      ...prevState,
                      ctaPercentage: defaultCtaPercentage || "",
                    }));
                    setFormErrors((prevState) => ({
                      ...prevState,
                      ctaPercentage: null,
                    }));
                  }}
                >
                  Restore
                </Typography>
              </Box>
              <IrisTextField
                key="ctaPercentage"
                className="CTA%_BOX"
                placeholder="Enter CTA%"
                value={
                  formState?.ctaPercentage !== undefined
                    ? formState.ctaPercentage
                    : ""
                }
                onChange={(e) => handleInputChange(e, "ctaPercentage")}
                mergeHelperTextElement={false}
                fieldLabelVariant="body2Medium"
                fieldLabelColor="text.dark"
                error={!!formErrors?.ctaPercentage}
                helperText={
                  formErrors?.ctaPercentage && (
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        gap: 0.5,
                        alignItems: "center",
                      }}
                    >
                      <ErrorIcon
                        sx={{
                          color: "error.main",
                          height: "16px",
                          width: "16px",
                        }}
                      />
                      <Typography variant="body2Regular" color="error.main">
                        {formErrors?.ctaPercentage}
                      </Typography>
                    </Box>
                  )
                }
                sx={{
                  ...textFieldMPStyle,

                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: formErrors?.ctaPercentage
                      ? "error.main"
                      : "coolGray.200",
                  },

                  "& .Mui-focused fieldset": {
                    borderColor: formErrors?.ctaPercentage
                      ? "#E35141 !important"
                      : "primary.main !important",
                  },
                }}
                helperTextColor="error.main"
              />
            </Box>

            <StyledDivider
              sx={{
                alignSelf:
                  formErrors?.ctaPercentage ||
                  formErrors?.athPercentage ||
                  formErrors?.perfomanceGoalsinput?.primaryGoalValue
                    ? "center"
                    : "flex-end",
              }}
            />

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
                <Typography
                  variant="body2Regular"
                  color="primary.main"
                  sx={{ cursor: "pointer" }}
                  onClick={() =>
                    setFormState((prevState) => ({
                      ...prevState,
                      athPercentage: "",
                    }))
                  }
                >
                  Clear
                </Typography>
              </Box>
              <IrisTextField
                key="athPercentage"
                className="ATH%_BOX"
                placeholder="Enter ATH%"
                value={
                  formState?.athPercentage !== undefined
                    ? formState.athPercentage
                    : ""
                }
                onChange={(e) => handleInputChange(e, "athPercentage")}
                sx={{
                  ...textFieldMPStyle,

                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: formErrors?.athPercentage
                      ? "error.main"
                      : "coolGray.200",
                  },

                  "& .Mui-focused fieldset": {
                    borderColor: formErrors?.athPercentage
                      ? "#E35141 !important"
                      : "primary.main !important",
                  },
                }}
                mergeHelperTextElement={false}
                error={!!formErrors?.athPercentage}
                helperText={
                  formErrors?.athPercentage && (
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        gap: 0.5,
                        alignItems: "center",
                      }}
                    >
                      <ErrorIcon
                        sx={{
                          color: "error.main",
                          height: "16px",
                          width: "16px",
                        }}
                      />
                      <Typography variant="body2Regular" color="error.main">
                        {formErrors?.athPercentage}
                      </Typography>
                    </Box>
                  )
                }
                helperTextColor="error.main"
              />
            </Box>
          </Box>

          {/* Performance goals inputs */}
          <Box
            sx={{
              flex: "60%",
              p: 3,
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb:
                (formErrors?.ctaPercentage || formErrors?.athPercentage) &&
                !formErrors?.perfomanceGoalsinput?.primaryGoalValue
                  ? 3
                  : 0,
            }}
          >
            {formState?.perfomanceGoalsinput?.primaryGoalType && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography variant="body2Medium" color="text.dark">
                  {
                    PerfomanceGoalMap.find(
                      (goal) =>
                        goal.value ===
                        formState?.perfomanceGoalsinput?.primaryGoalType
                    )?.display
                  }
                </Typography>
                <IrisTextField
                  key={formState?.perfomanceGoalsinput?.primaryGoalType}
                  placeholder={`Enter ${
                    PerfomanceGoalMap.find(
                      (goal) =>
                        goal.value ===
                        formState?.perfomanceGoalsinput?.primaryGoalType
                    )?.display
                  }`}
                  value={
                    formState?.perfomanceGoalsinput?.primaryGoalValue !==
                    undefined
                      ? formState.perfomanceGoalsinput.primaryGoalValue
                      : ""
                  }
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
                    startAdornment: PerfomanceGoalMap.find(
                      (goal) =>
                        goal.value ===
                        formState?.perfomanceGoalsinput?.primaryGoalType
                    )?.isCurrency ? (
                      <InputAdornment position="start">
                        <Typography variant="body1SemiBold" color="icon.main">
                          $
                        </Typography>
                      </InputAdornment>
                    ) : null,
                    endAdornment:
                      hoveredField ===
                      "perfomanceGoalsinput.primaryGoalValue" ? (
                        <InputAdornment position="end">
                          <DeleteOutlineOutlinedIcon
                            sx={{
                              color: "icon.dark",
                              height: "20px",
                              width: "20px",
                              cursor: "pointer",
                            }}
                            onClick={() =>
                              handleDeleteGoal(
                                "perfomanceGoalsinput.primaryGoalValue"
                              )
                            }
                          />
                        </InputAdornment>
                      ) : null,
                  }}
                  sx={{
                    ...textFieldMPStyle,

                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: formErrors?.perfomanceGoalsinput
                        ?.primaryGoalValue
                        ? "error.main"
                        : "coolGray.200",
                    },

                    "& .Mui-focused fieldset": {
                      borderColor: formErrors?.perfomanceGoalsinput
                        ?.primaryGoalValue
                        ? "#E35141 !important"
                        : "primary.main !important",
                    },
                  }}
                  mergeHelperTextElement={false}
                  fieldLabelVariant="body2Medium"
                  fieldLabelColor="text.dark"
                  error={!!formErrors?.perfomanceGoalsinput?.primaryGoalValue}
                  helperText={
                    formErrors?.perfomanceGoalsinput?.primaryGoalValue && (
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          gap: 0.5,
                          alignItems: "center",
                        }}
                      >
                        <ErrorIcon
                          sx={{
                            color: "error.main",
                            height: "16px",
                            width: "16px",
                          }}
                        />
                        <Typography variant="body2Regular" color="error.main">
                          {formErrors?.perfomanceGoalsinput?.primaryGoalValue}
                        </Typography>
                      </Box>
                    )
                  }
                />
              </Box>
            )}

            {formState?.perfomanceGoalsinput?.secondaryGoalType && (
              <>
                <StyledDivider
                  sx={{
                    alignSelf: formErrors?.perfomanceGoalsinput
                      ?.primaryGoalValue
                      ? "center"
                      : "flex-end",
                  }}
                />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                    mb: formErrors?.perfomanceGoalsinput?.primaryGoalValue
                      ? 3
                      : 0,
                  }}
                >
                  <Typography variant="body2Medium" color="text.dark">
                    {
                      PerfomanceGoalMap.find(
                        (goal) =>
                          goal.value ===
                          formState?.perfomanceGoalsinput?.secondaryGoalType
                      )?.display
                    }
                  </Typography>
                  <IrisTextField
                    key={formState?.perfomanceGoalsinput?.secondaryGoalType}
                    placeholder={`Enter ${
                      PerfomanceGoalMap.find(
                        (goal) =>
                          goal.value ===
                          formState?.perfomanceGoalsinput?.secondaryGoalType
                      )?.display
                    }`}
                    value={
                      formState?.perfomanceGoalsinput?.secondaryGoalValue !==
                      undefined
                        ? formState.perfomanceGoalsinput.secondaryGoalValue
                        : ""
                    }
                    onChange={(e) =>
                      handleInputChange(
                        e,
                        "perfomanceGoalsinput.secondaryGoalValue"
                      )
                    }
                    onMouseEnter={() =>
                      setHoveredField("perfomanceGoalsinput.secondaryGoalValue")
                    }
                    onMouseLeave={() => setHoveredField(null)}
                    InputProps={{
                      startAdornment: PerfomanceGoalMap.find(
                        (goal) =>
                          goal.value ===
                          formState?.perfomanceGoalsinput?.secondaryGoalType
                      )?.isCurrency ? (
                        <InputAdornment position="start">
                          <Typography variant="body1SemiBold" color="icon.main">
                            $
                          </Typography>
                        </InputAdornment>
                      ) : null,
                      endAdornment:
                        hoveredField ===
                        "perfomanceGoalsinput.secondaryGoalValue" ? (
                          <InputAdornment position="end">
                            <DeleteOutlineOutlinedIcon
                              sx={{
                                color: "icon.dark",
                                height: "20px",
                                width: "20px",
                                cursor: "pointer",
                              }}
                              onClick={() =>
                                handleDeleteGoal(
                                  "perfomanceGoalsinput.secondaryGoalValue"
                                )
                              }
                            />
                          </InputAdornment>
                        ) : null,
                    }}
                    sx={textFieldMPStyle}
                    mergeHelperTextElement={false}
                    fieldLabelVariant="body2Medium"
                    fieldLabelColor="text.dark"
                  />
                </Box>
              </>
            )}

            {/* Only show Add Goal button if we don't have both primary and secondary goals */}

            <Button
              variant="text"
              size="small"
              sx={{
                color: "primary.main",
                mt: "21px",
                mb: formErrors?.perfomanceGoalsinput?.primaryGoalValue ? 3 : 0,
              }}
              onClick={(event) => setAnchorEl(event.currentTarget)}
              disabled={getAvailableGoals().length === 0}
            >
              <Typography
                variant="body2Medium"
                color={
                  getAvailableGoals().length === 0
                    ? "primary.light"
                    : "primary.main"
                }
              >
                + Add goal
              </Typography>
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
          {getAvailableGoals().map((goal) => (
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
            borderBottomLeftRadius: "12px",
            borderBottomRightRadius: "12px",
            borderTopLeftRadius: "none",
            borderTopRightRadius: "none",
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
              <Typography variant="body2Medium" color="text.dark">
                Trading strategy
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <IrisSelect
                  options={[
                    { display: "Balanced", value: "Balanced" },
                    { display: "Quality Focused", value: "Quality_Focused" },
                    { display: "Aggresive", value: "Aggressive" },
                    { display: "Cost Effective", value: "Cost_Effective" },
                  ]}
                  selectedValues={formState?.tradingStrategy}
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
                    <Typography variant="body1Medium" color="text.dark">
                      Mojo Apply
                    </Typography>
                    <Box
                      sx={{
                        width: 40,
                        height: 20,
                        bgcolor: formState?.mojoApply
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
                          left: formState?.mojoApply ? 22 : 2,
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
                    <Typography variant="body1Medium" color="text.dark">
                      EasyApply
                    </Typography>
                    <Box
                      sx={{
                        width: 40,
                        height: 20,
                        bgcolor: formState?.easyApply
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
                          left: formState?.easyApply ? 22 : 2,
                          transition: "left 0.3s",
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column" }}>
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
                <Typography variant="body1Medium">More settings</Typography>
                {!showMoreSettings ? <ExpandMoreIcon /> : <ExpandLessIcon />}
              </Button>
              {/* {showMoreSettings && ( */}
              <Collapse in={showMoreSettings} timeout={300}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                    mt: 3,
                  }}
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
                        options={
                          campaignDurationOptions || [
                            { display: "7 days", value: "WEEKLY" },
                            { display: "30 days", value: "MONTHLY" },
                            { display: "1 year", value: "YEARLY" },
                          ]
                        }
                        selectedValues={formState?.campaignDuration}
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
                      <Typography variant="body1Medium" color="text.dark">
                        Title expansion
                      </Typography>
                      <Box
                        sx={{
                          width: 40,
                          height: 20,
                          bgcolor: formState?.titleExpansion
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
                            left: formState?.titleExpansion ? 22 : 2,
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
                      <Typography variant="body1Medium" color="text.dark">
                        Location expansion
                      </Typography>
                      <Box
                        sx={{
                          width: 40,
                          height: 20,
                          bgcolor: formState?.locationExpansion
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
                            left: formState?.locationExpansion ? 22 : 2,
                            transition: "left 0.3s",
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Collapse>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              p: 2,
              borderRadius: "12px",
            }}
          >
            <Button
              variant="outlined"
              sx={{
                borderColor: "border.main",
                color: "text.main",
              }}
              onClick={handleClearAll}
            >
              <Typography variant="body1Medium" color="text.dark">
                Clear all
              </Typography>
            </Button>
            <Button
              variant="contained"
              sx={{
                background:
                  "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
                mixBlendMode: "hard-light",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.25)",
                "&:hover": {
                  background:
                    "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
                  mixBlendMode: "hard-light",
                  boxShadow: "0px 6px 15px rgba(0, 0, 0, 0.3)",
                },
                "&.Mui-disabled": {
                  cursor: "not-allowed",
                  pointerEvents: "auto",
                  opacity: 0.3,
                  background:
                    "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
                },
              }}
              onClick={handleGenerateMediaPlan}
              startIcon={<AIicon />}
              disabled={!formState?.perfomanceGoalsinput?.primaryGoalType}
            >
              {!formState?.perfomanceGoalsinput?.primaryGoalType ? (
                <IrisTooltip
                  title="Please add at least one Performance goal to generate Media Plan"
                  placement="top-end"
                  sx={{ textAlign: "center" }}
                >
                  <Typography variant="body1Medium" color={"text.light"}>
                    Generate media plan
                  </Typography>
                </IrisTooltip>
              ) : (
                <Typography variant="body1Medium" color={"#fff"}>
                  Generate media plan
                </Typography>
              )}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ConfigureMediaPlan;
